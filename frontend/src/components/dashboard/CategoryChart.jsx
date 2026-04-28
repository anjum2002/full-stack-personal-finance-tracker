import Card from '../common/Card';

export default function CategoryChart({ categoryTotals }) {
  return (
    <Card title="Category Chart">
      <div className="chart-placeholder">Category chart placeholder</div>
      <div className="chart-legend">
        {categoryTotals.map((item) => (
          <div key={item.category} className="chart-legend-item">
            <span className="legend-dot" style={{ background: item.color }} />
            <span>{item.category}</span>
            <strong>₹{item.total}</strong>
          </div>
        ))}
      </div>
    </Card>
  );
}
