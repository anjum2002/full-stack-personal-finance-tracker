export default function Card({ title, children, fullWidth = false }) {
  return (
    <div className={`summary-card ${fullWidth ? 'full-width-card' : ''}`}>
      {title && <h3>{title}</h3>}
      {children}
    </div>
  );
}
