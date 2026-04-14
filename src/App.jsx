import { Routes, Route, NavLink } from 'react-router-dom';
import Dashboard from './pages/Dashboard.jsx';
import Leads from './pages/Leads.jsx';
import LeadDetail from './pages/LeadDetail.jsx';

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark">S</span>
        <span className="brand-name">Solaris</span>
      </div>

      <nav className="nav">
        <span className="nav-label">Workspace</span>
        <NavLink to="/" end>
          <span className="dot" />
          Dashboard
        </NavLink>
        <NavLink to="/leads">
          <span className="dot" />
          Leads
        </NavLink>
        <NavLink to="/campaigns" onClick={(e) => e.preventDefault()}>
          <span className="dot" />
          Campaigns
        </NavLink>
        <NavLink to="/inbox" onClick={(e) => e.preventDefault()}>
          <span className="dot" />
          Inbox
        </NavLink>
        <NavLink to="/settings" onClick={(e) => e.preventDefault()}>
          <span className="dot" />
          Settings
        </NavLink>
      </nav>

      <div className="sidebar-foot">
        <div className="status">
          <span className="pulse" />
          Agent online
        </div>
        <div>v0.1.0 · build 0414</div>
      </div>
    </aside>
  );
}

export default function App() {
  return (
    <div className="app">
      <Sidebar />
      <main className="main">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/leads" element={<Leads />} />
          <Route path="/leads/:id" element={<LeadDetail />} />
          <Route path="*" element={<Dashboard />} />
        </Routes>
      </main>
    </div>
  );
}
