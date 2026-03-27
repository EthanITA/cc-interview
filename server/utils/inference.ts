import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const CLASSIFY_PROMPT = `You classify bookmarks into tags. Given a URL, title, and description, return 2-4 tags.

Tag rules:
- Lowercase single words only (e.g. react, python, design, tutorial)
- For compound concepts, use the common abbreviation (e.g. ml, devops, css, api)
- Be specific: prefer "react" over "javascript", "postgres" over "database"
- Include both topic and format when relevant (e.g. ["react", "tutorial"] not just ["react"])`;

const CLASSIFY_TOOL: Anthropic.Tool = {
  name: "classify",
  description: "Return classification tags for a bookmark",
  input_schema: {
    type: "object",
    properties: {
      tags: {
        type: "array",
        items: { type: "string" },
        minItems: 2,
        maxItems: 4,
        description: "2-4 lowercase tags",
      },
    },
    required: ["tags"],
  },
};

export async function classifyBookmark(
  url: string,
  title: string,
  description: string
): Promise<string[]> {
  const message = await client.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 128,
    system: CLASSIFY_PROMPT,
    tools: [CLASSIFY_TOOL],
    tool_choice: { type: "tool", name: "classify" },
    messages: [{ role: "user", content: `url: ${url}\ntitle: ${title}\ndescription: ${description}` }],
  });

  const block = message.content.find((b) => b.type === "tool_use");
  if (!block || block.type !== "tool_use") return [];

  const { tags } = block.input as { tags: string[] };
  return tags;
}
