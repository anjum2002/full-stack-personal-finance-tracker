import Card from '../common/Card';

export default function IncomeExpenseChart({ income, expense }) {
  return (
    <Card title="Income vs Expense">
      <div className="chart-placeholder">Income vs Expense chart placeholder</div>
      <div className="inline-grid" style={{ marginTop: 16 }}>
        <div>
          <p>Income</p>
          <strong>₹{income.toLocaleString()}</strong>
        </div>
        <div>
          <p>Expense</p>
          <strong>₹{expense.toLocaleString()}</strong>
        </div>
      </div>
    </Card>
  );
}
