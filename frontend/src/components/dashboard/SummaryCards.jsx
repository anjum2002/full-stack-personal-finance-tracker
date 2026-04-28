import Card from '../common/Card';
import { formatCurrency } from '../../utils/formatCurrency';

export default function SummaryCards({ income, expense, remaining }) {
  return (
    <div className="cards-row">
      <Card title="Total Income" value={formatCurrency(income)} accent="green" />
      <Card title="Total Expense" value={formatCurrency(expense)} accent="red" />
      <Card title="Remaining" value={formatCurrency(remaining)} accent="dark" />
    </div>
  );
}
