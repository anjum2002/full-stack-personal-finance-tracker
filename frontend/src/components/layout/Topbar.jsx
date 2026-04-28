import { useAuth } from '../../context/AuthContext';

export default function Topbar({ title }) {
  const { user } = useAuth();

  return (
    <div className="topbar">
      <div>
        <p className="topbar-label">{title}</p>
        <h1 className="topbar-title">Welcome back, {user?.name}</h1>
      </div>
      <div className="topbar-profile">
        <p>Profile</p>
        <span className="small-pill">{user?.role === 'admin' ? 'Admin' : 'User'}</span>
      </div>
    </div>
  );
}
