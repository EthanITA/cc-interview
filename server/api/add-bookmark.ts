const bookmarks: string[] = []

export default defineEventHandler(async (event) => {
  const { url } = await readBody<{ url: string }>(event)

  if (!url || typeof url !== 'string') {
    throw createError({ statusCode: 400, statusMessage: 'Missing or invalid url' })
  }

  bookmarks.push(url)

  setResponseStatus(event, 201)
  return "OK"
})
