import Card from '../common/Card';

export default function SmartInsights({ insights }) {
  return (
    <Card title="Smart Insights" fullWidth>
      <ul className="insights-list">
        {insights.map((insight) => (
          <li key={insight}>{insight}</li>
        ))}
      </ul>
    </Card>
  );
}
