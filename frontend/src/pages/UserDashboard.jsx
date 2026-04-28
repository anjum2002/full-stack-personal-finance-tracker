import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import SummaryCard from '../components/SummaryCard';
import ChartCard from '../components/ChartCard';
import TransactionTable from '../components/TransactionTable';
import { transactionApi } from '../services/api';
import { useAuth } from '../context/AuthContext';

const categories = ['Food', 'Rent', 'Travel', 'Utilities', 'Shopping', 'Salary'];

export default function UserDashboard() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isAuthenticated) return;
    transactionApi.list().then(setTransactions).catch((err) => setError(err.message));
  }, [isAuthenticated]);

  const stats = useMemo(() => {
    const income = transactions.filter((tx) => tx.type === 'income').reduce((sum, tx) => sum + tx.amount, 0);
    const expense = transactions.filter((tx) => tx.type === 'expense').reduce((sum, tx) => sum + tx.amount, 0);
    const balance = income - expense;
    const byCategory = categories.map((category) => ({
      category,
      total: transactions.filter((tx) => tx.category === category).reduce((sum, tx) => sum + tx.amount, 0)
    }));
    return { income, expense, balance, byCategory };
  }, [transactions]);

  const deleteTransaction = async (id) => {
    try {
      await transactionApi.remove(id);
      setTransactions((list) => list.filter((tx) => tx.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="dashboard-shell">
      <Sidebar />
      <main className="content-area">
        <Navbar subtitle="User Dashboard" />
        <div className="cards-row">
          <SummaryCard title="Total Balance" value={`₹${stats.balance.toLocaleString()}`} color="#0f172a" extra="Track income and savings" />
          <SummaryCard title="Income" value={`₹${stats.income.toLocaleString()}`} color="#047857" extra="Positive cash flow" />
          <SummaryCard title="Expense" value={`₹${stats.expense.toLocaleString()}`} color="#dc2626" extra="Spending this month" />
        </div>
        <div className="layout-grid">
          <ChartCard title="Spending by Category">
            <div style={{ display: 'grid', gap: 10 }}>
              {stats.byCategory.slice(0, 4).map((item) => (
                <div key={item.category} style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                  <span>{item.category}</span>
                  <span>₹{item.total}</span>
                </div>
              ))}
            </div>
          </ChartCard>
          <ChartCard title="Income vs Expense">
            <div style={{ display: 'grid', gap: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Income</span>
                <span>₹{stats.income}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Expense</span>
                <span>₹{stats.expense}</span>
              </div>
            </div>
          </ChartCard>
        </div>
        {error && <p className="status-message">{error}</p>}
        <TransactionTable transactions={transactions.slice(0, 5)} onDelete={deleteTransaction} />
      </main>
    </div>
  );
}
