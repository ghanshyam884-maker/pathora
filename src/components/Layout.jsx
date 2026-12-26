import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Compass, LayoutDashboard, Route, FileText, BookOpen, UserRound, LogOut, Menu, X } from 'lucide-react';
import { signOut } from '../lib/storage';

const links = [
  ['/app', 'Overview', LayoutDashboard],
  ['/app/discover', 'Career discovery', Compass],
  ['/app/roadmap', 'My roadmap', Route],
  ['/app/library', 'PDF reader', FileText],
  ['/app/learn', 'Learning tips', BookOpen],
  ['/app/profile', 'My profile', UserRound]
];

export default function Layout({ user, children }) {
  const nav = useNavigate();
  const [open, setOpen] = React.useState(false);

  return (
    <div className="app-shell">
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <span className="brand-mark"><Compass size={21}/></span>
          <span>pathora<span className="brand-dot">.</span></span>
          <button className="mobile-close icon-button" onClick={() => setOpen(false)}><X/></button>
        </div>
        <div className="side-label">WORKSPACE</div>
        <nav>
          {links.map(([to, label, Icon]) => (
            <NavLink
              end={to === '/app'}
              onClick={() => setOpen(false)}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              to={to}
              key={to}
            >
              <Icon size={18}/><span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button className="nav-link signout" onClick={() => { signOut(); nav('/'); }}>
            <LogOut size={18}/><span>Sign out</span>
          </button>
          <div className="mini-user">
            <div className="avatar">{user.name?.[0]?.toUpperCase()}</div>
            <div><strong>{user.name}</strong><small>Student account</small></div>
          </div>
        </div>
      </aside>
      {open && <div className="mobile-scrim" onClick={() => setOpen(false)}/>}
      <main className="main-area">
        <header className="topbar">
          <button className="mobile-menu icon-button" onClick={() => setOpen(true)}><Menu/></button>
          <div className="breadcrumb">Your learning space <span>/</span> <b>Pathora</b></div>
          <div className="topbar-right">
            <span className="status-dot"/> Your progress, your pace
            <div className="avatar small">{user.name?.[0]?.toUpperCase()}</div>
          </div>
        </header>
        <div className="page-content">{children}</div>
      </main>
    </div>
  );
}
