export async function request(method = 'GET', path = '', body) {
  const response = await fetch('/api/reports' + path, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : {},
    body: body ? JSON.stringify(body) : undefined
  })
  const data = await response.json().catch(() => null)
  if (!response.ok || data === null) {
    throw new Error(data?.error || 'Check that the API is running.')
  }
  return data
}