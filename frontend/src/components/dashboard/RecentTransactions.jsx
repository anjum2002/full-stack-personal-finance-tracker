import Card from '../common/Card';
import { formatCurrency } from '../../utils/formatCurrency';

export default function RecentTransactions({ transactions, onDelete }) {
  return (
    <Card title="Recent Transactions" fullWidth>
      <table className="transaction-table">
        <thead>
          <tr>
            <th>Category</th>
            <th>Amount</th>
            <th>Type</th>
            <th>Date</th>
            <th>Note</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => (
            <tr key={tx.id}>
              <td>{tx.category}</td>
              <td>{formatCurrency(tx.amount)}</td>
              <td className={tx.type === 'income' ? 'transaction-status-income' : 'transaction-status-expense'}>{tx.type}</td>
              <td>{tx.date}</td>
              <td>{tx.note}</td>
              <td>
                <button className="text-button" onClick={() => onDelete(tx.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
