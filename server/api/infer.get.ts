import { classifyBookmark } from "../utils/inference";

export default defineEventHandler(async (event) => {
  const { q } = getQuery(event);

  if (!q || typeof q !== "string") {
    throw createError({
      statusCode: 400,
      statusMessage: "Missing query param: q",
    });
  }

  const text = await classifyBookmark(q, "hello", "hello");

  return { text };
});
