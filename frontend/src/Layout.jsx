import { NavLink, useLocation } from 'react-router-dom';

// Sidebar that every page shares
function Layout({ children }) {
  useLocation(); // redraw the menu when the page changes
  const role = localStorage.getItem('role');
  const isOwner = role === 'owner' || role === 'admin';

  return (
    <div className="app">
      <aside className="sidebar">
        <span className="logo logo-desktop">ONFOOT</span>
        <nav className="nav">
          <NavLink to="/"><i className="bi bi-house"></i><span>Home</span></NavLink>
          {isOwner && <NavLink to="/dashboard"><i className="bi bi-grid"></i><span>Dashboard</span></NavLink>}
          <NavLink to="/login"><i className="bi bi-person"></i><span>{role ? 'Account' : 'Login'}</span></NavLink>
        </nav>
      </aside>

      <div className="main">
        <header className="topbar">
          <span className="logo logo-mobile">ONFOOT</span>
        </header>
        <main className="content">{children}</main>
      </div>
    </div>
  );
}

export default Layout;
