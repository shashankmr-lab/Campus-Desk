import assert from 'node:assert/strict'
const base = 'http://127.0.0.1:5000/api/reports'
async function check(method, path, body, expected) {
  const response = await fetch(base + path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  })
  const result = await response.json()
  console.log(method, path || '/', response.status)
  assert.equal(response.status, expected)
  return result
}
const sample = { item: ' Test bottle ', place: 'Lab', kind: 'Found' }
await check('POST', '', { ...sample, item: '   ' }, 400)
await check('DELETE', '/bad-id', undefined, 400)
const row = await check('POST', '', sample, 201)
const path = '/' + row._id
try {
  assert.equal(row.item, 'Test bottle')
  assert.equal(row.returned, false)
  const rows = await check('GET', '', undefined, 200)
  assert.ok(rows.some(r => r._id === row._id))
  await check('PATCH', path, { returned: 'yes' }, 400)
  const updated = await check('PATCH', path, { returned: true }, 200)
  assert.equal(updated.returned, true)
} finally {
  await check('DELETE', path, undefined, 200)
}
await check('PATCH', path, { returned: false }, 404)
console.log('All checks passed')
