import { getJson, postJson } from './http.js'

export function fetchArticles() {
  return getJson('/api/articles')
}

export function sendComment(articleId, comment) {
  return postJson(`/api/articles/${articleId}/comments`, comment)
}
