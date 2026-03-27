import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const CLASSIFY_PROMPT = `You classify bookmarks into tags. Given a URL, title, and description, return 2-4 tags as a JSON array.

Tag rules:
- Lowercase single words only (e.g. react, python, design, tutorial)
- For compound concepts, use the common abbreviation (e.g. ml, devops, css, api)
- Be specific: prefer "react" over "javascript", "postgres" over "database"
- Include both topic and format when relevant (e.g. ["react", "tutorial"] not just ["react"])

Return ONLY the JSON array, no explanation.`;

export async function classifyBookmark(url: string, title: string, description: string): Promise<string[]> {
  const message = await client.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 128,
    system: CLASSIFY_PROMPT,
    messages: [{ role: "user", content: `url: ${url}\ntitle: ${title}\ndescription: ${description}` }],
  });

  const block = message.content.at(0);
  if (!block || block.type !== "text") return [];

  const tags = JSON.parse(block.text);
  if (!Array.isArray(tags)) return [];
  return tags.filter((t): t is string => typeof t === "string");
}
