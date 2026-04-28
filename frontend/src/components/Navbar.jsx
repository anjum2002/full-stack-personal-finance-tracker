import { useAuth } from '../context/AuthContext';

export default function Navbar({ subtitle }) {
  const { user } = useAuth();
  return (
    <div className="header-row">
      <div>
        <p style={{ margin: 0, color: '#64748b', textTransform: 'uppercase', letterSpacing: 1.2, fontSize: 12 }}>
          {subtitle}
        </p>
        <h1 style={{ margin: '8px 0 0', fontSize: '1.8rem' }}>Welcome back, {user?.name}</h1>
      </div>
      <div style={{ textAlign: 'right' }}>
        <p style={{ margin: 0, color: '#475569' }}>Profile</p>
        <span className="small-pill">{user?.role === 'admin' ? 'Admin' : 'User'}</span>
      </div>
    </div>
  );
}
