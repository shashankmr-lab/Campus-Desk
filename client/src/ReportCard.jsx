export default function ReportCard({ report, disabled, onToggle, onRemove }) {
  return (
    <article>
      <small>{report.returned ? 'Returned' : report.kind}</small>
      <h2>{report.item}</h2>
      <p>{report.place}</p>
      <button disabled={disabled} onClick={onToggle}>
        {report.returned ? 'Reopen' : 'Mark returned'}
      </button>
      <button className="remove" disabled={disabled} onClick={onRemove}>
        Delete
      </button>
    </article>
  )
}