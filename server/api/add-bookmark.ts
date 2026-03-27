interface BookmarkBody {
  url: string;
  title?: string;
  tags?: string[];
}

export interface Bookmark {
  url: string;
  title: string;
  savedAt: string;
  tags: string[];
}

const bookmarks: Bookmark[] = [];

async function fetchTitle(url: string): Promise<string> {
  try {
    const html = await $fetch<string>(url, { responseType: "text" });
    const match = html.match(/<title[^>]*>([^<]+)<\/title>/i);
    return match?.[1]?.trim() ?? url;
  } catch {
    return url;
  }
}

export default defineEventHandler(async (event) => {
  const { url } = await readBody<BookmarkBody>(event);

  if (!url || typeof url !== "string") {
    throw createError({
      statusCode: 400,
      statusMessage: "Missing or invalid url",
    });
  }

  const resolvedTitle = title?.trim() || (await fetchTitle(url));

  const bookmark: Bookmark = {
    url,
    title: resolvedTitle,
    savedAt: new Date().toISOString(),
    tags: [],
  };

  bookmarks.push(bookmark);

  setResponseStatus(event, 201);
  return { bookmark };
});
