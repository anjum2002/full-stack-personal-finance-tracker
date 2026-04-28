import Card from '../common/Card';
import { getSpendingHealth } from '../../utils/spendingHealth';

export default function SpendingHealthCard({ income, expense }) {
  const health = getSpendingHealth(income, expense);
  const progress = Math.min(100, Math.round((expense / Math.max(income, 1)) * 100));

  return (
    <Card title="Spending Health" fullWidth>
      <div className="spending-health">
        <strong>{health.label}</strong>
        <p>{health.message}</p>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <p className="progress-text">{progress}% income used</p>
      </div>
    </Card>
  );
}
