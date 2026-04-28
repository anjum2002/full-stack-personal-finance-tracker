import { useEffect, useMemo, useState } from 'react';
import Layout from '../components/layout/Layout';
import Card from '../components/common/Card';
import { transactionApi } from '../services/api';
import { calculateSummary } from '../utils/calculateSummary';

export default function Reports() {
  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    transactionApi.list().then(setTransactions).catch((err) => setError(err.message));
  }, []);

  const summary = useMemo(() => calculateSummary(transactions), [transactions]);
  const categoryBreakdown = useMemo(() => {
    return transactions.reduce((acc, tx) => {
      acc[tx.category] = (acc[tx.category] || 0) + tx.amount;
      return acc;
    }, {});
  }, [transactions]);

  const savings = summary.income > 0 ? Math.max(0, ((summary.income - summary.expense) / summary.income) * 100) : 0;

  return (
    <Layout title="Reports">
      <div className="layout-grid">
        <Card title="Monthly spending chart">
          <div className="chart-placeholder">Chart placeholder</div>
        </Card>
        <Card title="Category comparison">
          <ul className="insights-list">
            {Object.entries(categoryBreakdown).map(([category, total]) => (
              <li key={category}>{category}: ₹{total}</li>
            ))}
          </ul>
        </Card>
      </div>
      <div className="info-box">
        <h4>Savings percentage</h4>
        <p>{savings.toFixed(1)}% of income saved</p>
      </div>
      {error && <p className="status-message">{error}</p>}
    </Layout>
  );
}
