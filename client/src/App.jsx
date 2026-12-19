import { useEffect, useState } from 'react'
import { request } from './api.js'
import ReportCard from './ReportCard.jsx'
export default function App() {
  const [reports, setReports] = useState([])
  const [query, setQuery] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(true)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    request()
      .then(rows => {
        setReports(rows)
        setReady(true)
      })
      .catch(err => setError(err.message))
      .finally(() => setBusy(false))
  }, [])
  async function run(action) {
    setBusy(true)
    setError('')
    try {
      await action()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }
  function add(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const item = data.get('item').trim()
    const place = data.get('place').trim()
    const kind = data.get('kind')
    if (item.length < 2 || place.length < 2) {
      setError('Enter at least two characters per field.')
      return
    }
    run(async () => {
      const saved = await request('POST', '', { item, place, kind })
      setReports(old => [saved, ...old])
      setQuery('')
      form.reset()
    })
  }
  function toggle(report) {
    run(async () => {
      const updated = await request('PATCH', '/' + report._id, {
        returned: !report.returned
      })
      setReports(old => old.map(r => r._id === updated._id ? updated : r))
    })
  }
  function remove(id) {
    if (!window.confirm('Delete this report permanently?')) return
    run(async () => {
      await request('DELETE', '/' + id)
      setReports(old => old.filter(r => r._id !== id))
    })
  }
  const term = query.trim().toLowerCase()
  const visible = reports.filter(r =>
    (r.item + ' ' + r.place).toLowerCase().includes(term)
  )
  return (
    <main>
      <small>STUDENT DESK / CAMPUS BOARD</small>
      <h1>Lost &amp; Found</h1>
      <p>Open on campus: {reports.filter(r => !r.returned).length}</p>
      <p>Use sample items only. Collect matches at the student desk.</p>
      <form onSubmit={add}>
        <fieldset disabled={busy || !ready}>
          <label>Type<select name="kind"><option>Lost</option><option>Found</option></select></label>
          <label>Item<input name="item" required minLength={2} maxLength={60} /></label>
          <label>Location<input name="place" required minLength={2} maxLength={60} /></label>
          <button>Post report</button>
        </fieldset>
      </form>
      {error && <p role="alert">{error} Refresh to reload the board.</p>}
      <label>Search item or location
        <input type="search" value={query} onChange={e => setQuery(e.target.value)} />
      </label>
      <p role="status">{busy ? 'Working…' : ready ? visible.length + ' matches' : 'Offline'}</p>
      {ready && !visible.length && <p>{reports.length ? 'Try another search.' : 'No reports yet.'}</p>}
      <section>
        {visible.map(r => (
          <ReportCard key={r._id} report={r} disabled={busy}
            onToggle={() => toggle(r)} onRemove={() => remove(r._id)} />
        ))}
      </section>
    </main>
  )
}