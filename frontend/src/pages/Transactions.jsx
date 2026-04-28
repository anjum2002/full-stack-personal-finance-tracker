import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import TransactionFilters from '../components/transactions/TransactionFilters';
import TransactionTable from '../components/transactions/TransactionTable';
import { transactionApi } from '../services/api';
import { calculateSummary } from '../utils/calculateSummary';

export default function Transactions() {
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState([]);
  const [filters, setFilters] = useState({ month: '', category: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    transactionApi.list().then(setTransactions).catch((err) => setError(err.message));
  }, []);

  const filtered = useMemo(() => {
    return transactions.filter((tx) => {
      if (filters.month && !tx.date.startsWith(filters.month)) return false;
      if (filters.category && tx.category !== filters.category) return false;
      return true;
    });
  }, [filters, transactions]);

  const summary = useMemo(() => calculateSummary(filtered), [filtered]);

  const handleFilterChange = (event) => {
    const { name, value } = event.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const deleteTransaction = async (id) => {
    try {
      await transactionApi.remove(id);
      setTransactions((list) => list.filter((tx) => tx.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Layout title="Transactions">
      <div className="layout-grid">
        <TransactionFilters month={filters.month} category={filters.category} onChange={handleFilterChange} />
        <div className="info-box">
          <h4>Summary</h4>
          <p>Total Income: ₹{summary.income}</p>
          <p>Total Expense: ₹{summary.expense}</p>
          <p>Remaining: ₹{summary.remaining}</p>
        </div>
      </div>
      <div className="page-card" style={{ marginTop: 20 }}>
        <button className="primary-btn" onClick={() => navigate('/transactions/add')}>
          Add Transaction
        </button>
      </div>
      <TransactionTable transactions={filtered} onDelete={deleteTransaction} />
      {error && <p className="status-message">{error}</p>}
    </Layout>
  );
}
