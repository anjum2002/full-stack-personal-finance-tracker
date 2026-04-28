import Card from '../common/Card';

export default function BudgetProgress({ budget, expense }) {
  const used = Math.min(100, Math.round((expense / Math.max(budget, 1)) * 100));

  return (
    <Card title="Budget Progress">
      <div className="budget-progress">
        <p>Monthly budget: ₹{budget.toLocaleString()}</p>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${used}%` }} />
        </div>
        <p>{used}% of budget used</p>
      </div>
    </Card>
  );
}
