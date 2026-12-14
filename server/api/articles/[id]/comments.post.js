export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  return {
    id: Date.now(),
    author: body?.author ?? '',
    text: body?.text ?? '',
  }
})
