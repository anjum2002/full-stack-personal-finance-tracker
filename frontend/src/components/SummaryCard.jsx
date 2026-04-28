export default function SummaryCard({ title, value, extra, color = '#0f172a' }) {
  return (
    <div className="summary-card">
      <h3>{title}</h3>
      <p className="value" style={{ color }}>{value}</p>
      {extra ? <p style={{ marginTop: 10, color: '#64748b' }}>{extra}</p> : null}
    </div>
  );
}
