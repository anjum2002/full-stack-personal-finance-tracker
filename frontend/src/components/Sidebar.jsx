import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Sidebar({ admin = false }) {
  const { logout, user } = useAuth();

  return (
    <aside className="sidebar">
      <div style={{ marginBottom: 28 }}>
        <p style={{ margin: 0, color: '#047857', fontWeight: 800, letterSpacing: '0.08em' }}>FinTrack</p>
        <h2 style={{ margin: '10px 0 0', fontSize: '1.4rem' }}>Hello, {user?.name}</h2>
      </div>
      <nav>
        {admin ? (
          <>
            <NavLink to="/admin" className="nav-link">Dashboard</NavLink>
            <NavLink to="/admin/users" className="nav-link">Users</NavLink>
            <NavLink to="/admin/analytics" className="nav-link">Analytics</NavLink>
          </>
        ) : (
          <>
            <NavLink to="/dashboard" className="nav-link">Dashboard</NavLink>
            <NavLink to="/transactions" className="nav-link">Transactions</NavLink>
            <NavLink to="/transactions/add" className="nav-link">Add Transaction</NavLink>
            <NavLink to="/reports" className="nav-link">Reports</NavLink>
          </>
        )}
        <button onClick={logout} className="primary-btn" style={{ marginTop: 20, width: '100%' }}>
          Logout
        </button>
      </nav>
    </aside>
  );
}
