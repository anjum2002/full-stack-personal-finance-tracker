import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Sidebar({ admin = false }) {
  const { logout, user } = useAuth();

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span>FinTrack</span>
        <strong>{user?.name}</strong>
      </div>
      <nav className="sidebar-nav">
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
      </nav>
      <button className="primary-btn sidebar-logout" onClick={logout}>
        Logout
      </button>
    </aside>
  );
}
