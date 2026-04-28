import { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import ChartCard from '../components/ChartCard';
import { adminApi } from '../services/api';

export default function Analytics() {
  const [logs, setLogs] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    adminApi.logs().then(setLogs).catch((err) => setError(err.message));
  }, []);

  return (
    <div className="dashboard-shell">
      <Sidebar admin />
      <main className="content-area">
        <Navbar subtitle="Analytics & logs" />
        <div className="layout-grid">
          <ChartCard title="Expense category trends">
            <div style={{ minHeight: 150, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>
              <span>Trend chart placeholder</span>
            </div>
          </ChartCard>
          <ChartCard title="Monthly transaction volume">
            <div style={{ minHeight: 150, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>
              <span>Volume chart placeholder</span>
            </div>
          </ChartCard>
        </div>
        <div className="page-card" style={{ marginTop: 24 }}>
          <h3>System logs</h3>
          <ul>
            {logs.map((log, index) => (
              <li key={index} style={{ marginBottom: 8, color: '#475569' }}>
                {new Date(log.time).toLocaleString()} — {log.path} — User {log.userId}
              </li>
            ))}
          </ul>
        </div>
        {error && <p className="status-message">{error}</p>}
      </main>
    </div>
  );
}
