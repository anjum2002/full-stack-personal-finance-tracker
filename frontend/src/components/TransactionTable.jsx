export default function TransactionTable({ transactions, onDelete }) {
  return (
    <div className="page-card">
      <h3>Recent Transactions</h3>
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
              <td>{tx.type === 'expense' ? `-₹${tx.amount}` : `+₹${tx.amount}`}</td>
              <td className={tx.type === 'income' ? 'transaction-status-income' : 'transaction-status-expense'}>
                {tx.type}
              </td>
              <td>{tx.date}</td>
              <td>{tx.note}</td>
              <td>
                <button
                  onClick={() => onDelete(tx.id)}
                  style={{ border: 'none', background: 'transparent', color: '#dc2626', fontWeight: 700 }}
                >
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
