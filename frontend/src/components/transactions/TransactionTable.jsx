import { formatCurrency } from '../../utils/formatCurrency';

export default function TransactionTable({ transactions, onDelete }) {
  return (
    <div className="page-card">
      <h3>Transactions</h3>
      <table className="transaction-table">
        <thead>
          <tr>
            <th>Category</th>
            <th>Amount</th>
            <th>Type</th>
            <th>Date</th>
            <th>Note</th>
            <th>Action</th>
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
    </div>
  );
}
