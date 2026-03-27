import type { Bookmark } from "#shared/types";

interface BookmarkBody {
  url: string;
  title?: string;
  tags?: string[];
}

interface PageMetadata {
  title: string;
  description: string;
}

const bookmarks: Bookmark[] = [];

async function fetchMetadata(url: string): Promise<PageMetadata> {
  try {
    const html = await $fetch<string>(url, { responseType: "text" });
    const title =
      html.match(/<meta[^>]+property="og:title"[^>]+content="([^"]+)"/i)?.[1] ||
      html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1]?.trim() ||
      url;
    const description =
      html.match(/<meta[^>]+property="og:description"[^>]+content="([^"]+)"/i)?.[1] ||
      html.match(/<meta[^>]+name="description"[^>]+content="([^"]+)"/i)?.[1] ||
      "";
    return { title, description };
  } catch {
    return { title: url, description: "" };
  }
}

export default defineEventHandler(async (event) => {
  const { url, title, tags = [] } = await readBody<BookmarkBody>(event);

  if (!url || typeof url !== "string") {
    throw createError({
      statusCode: 400,
      statusMessage: "Missing or invalid url",
    });
  }

  const meta = await fetchMetadata(url);
  const resolvedTitle = title?.trim() || meta.title;

  const bookmark: Bookmark = {
    url,
    title: resolvedTitle,
    description: meta.description,
    savedAt: new Date().toISOString(),
    tags,
  };

  bookmarks.push(bookmark);

  setResponseStatus(event, 201);
  return { bookmark };
});
