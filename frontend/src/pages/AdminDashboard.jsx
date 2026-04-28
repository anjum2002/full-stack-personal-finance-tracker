import { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import SummaryCard from '../components/SummaryCard';
import ChartCard from '../components/ChartCard';
import { adminApi } from '../services/api';

export default function AdminDashboard() {
  const [metrics, setMetrics] = useState({ totalUsers: 0, totalTransactions: 0, revenue: 0, monthlyGrowth: 0 });
  const [error, setError] = useState('');

  useEffect(() => {
    adminApi.metrics().then(setMetrics).catch((err) => setError(err.message));
  }, []);

  return (
    <div className="dashboard-shell">
      <Sidebar admin />
      <main className="content-area">
        <Navbar subtitle="Admin Overview" />
        <div className="cards-row">
          <SummaryCard title="Total Users" value={metrics.totalUsers} color="#0f172a" />
          <SummaryCard title="Transactions" value={metrics.totalTransactions} color="#0f172a" />
          <SummaryCard title="Revenue" value={`₹${metrics.revenue}`} color="#047857" />
          <SummaryCard title="Growth" value={`${metrics.monthlyGrowth}%`} color="#0f172a" />
        </div>
        <div className="layout-grid">
          <ChartCard title="User Growth Chart">
            <div style={{ minHeight: 160, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>
              <span>Growth trend placeholder</span>
            </div>
          </ChartCard>
          <ChartCard title="Most Used Categories">
            <div style={{ display: 'grid', gap: 8 }}>
              <span>Food</span>
              <span>Travel</span>
              <span>Bills</span>
              <span>Shopping</span>
            </div>
          </ChartCard>
        </div>
        {error && <p className="status-message">{error}</p>}
      </main>
    </div>
  );
}
