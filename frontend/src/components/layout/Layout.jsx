import Sidebar from './Sidebar';
import Topbar from './Topbar';

export default function Layout({ title, children, admin = false }) {
  return (
    <div className="dashboard-shell">
      <Sidebar admin={admin} />
      <main className="content-area">
        <Topbar title={title} />
        {children}
      </main>
    </div>
  );
}
