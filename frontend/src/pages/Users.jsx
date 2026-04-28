import { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { adminApi } from '../services/api';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    adminApi.users().then(setUsers).catch((err) => setError(err.message));
  }, []);

  return (
    <div className="dashboard-shell">
      <Sidebar admin />
      <main className="content-area">
        <Navbar subtitle="User management" />
        <div className="page-card">
          <h3>User list</h3>
          <table className="transaction-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role === 'admin' ? 'Admin' : 'Active'}</td>
                  <td>
                    <button style={{ background: 'transparent', border: 'none', color: '#0f172a', fontWeight: 700 }}>
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {error && <p className="status-message">{error}</p>}
      </main>
    </div>
  );
}
