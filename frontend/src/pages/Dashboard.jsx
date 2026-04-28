import { useEffect, useMemo, useState } from 'react';
import Layout from '../components/layout/Layout';
import SummaryCards from '../components/dashboard/SummaryCards';
import SpendingHealthCard from '../components/dashboard/SpendingHealthCard';
import BudgetProgress from '../components/dashboard/BudgetProgress';
import SmartInsights from '../components/dashboard/SmartInsights';
import CategoryChart from '../components/dashboard/CategoryChart';
import IncomeExpenseChart from '../components/dashboard/IncomeExpenseChart';
import RecentTransactions from '../components/dashboard/RecentTransactions';
import { transactionApi } from '../services/api';
import { calculateSummary } from '../utils/calculateSummary';

const defaultTotals = [
  { category: 'Food', total: 450, color: '#f97316' },
  { category: 'Travel', total: 1200, color: '#0ea5e9' },
  { category: 'Bills', total: 800, color: '#22c55e' },
  { category: 'Shopping', total: 950, color: '#8b5cf6' }
];

export default function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    transactionApi.list().then(setTransactions).catch((err) => setError(err.message));
  }, []);

  const summary = useMemo(() => calculateSummary(transactions), [transactions]);

  const insights = [
    'Shopping is your highest spending category',
    'You saved ₹30,000 this month',
    'Try setting a budget for Travel next month'
  ];

  const deleteTransaction = async (id) => {
    try {
      await transactionApi.remove(id);
      setTransactions((list) => list.filter((tx) => tx.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Layout title="Dashboard">
      <SummaryCards income={summary.income} expense={summary.expense} remaining={summary.remaining} />
      <div className="layout-grid">
        <SpendingHealthCard income={summary.income} expense={summary.expense} />
        <BudgetProgress budget={50000} expense={summary.expense} />
      </div>
      <SmartInsights insights={insights} />
      <div className="layout-grid">
        <CategoryChart categoryTotals={defaultTotals} />
        <IncomeExpenseChart income={summary.income} expense={summary.expense} />
      </div>
      <RecentTransactions transactions={transactions.slice(0, 5)} onDelete={deleteTransaction} />
      {error && <p className="status-message">{error}</p>}
    </Layout>
  );
}
