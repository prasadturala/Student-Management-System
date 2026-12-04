import React from 'react';

function Navbar({ activePage, onNavigate, user, onLogout }) {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <span>Student Management System</span>
      </div>

      <nav className="navbar-links" aria-label="Primary navigation">
        <button
          type="button"
          className={`nav-btn ${activePage === 'dashboard' ? 'active' : ''}`}
          onClick={() => onNavigate('dashboard')}
        >
          Dashboard
        </button>
        <button
          type="button"
          className={`nav-btn ${activePage === 'students' ? 'active' : ''}`}
          onClick={() => onNavigate('students')}
        >
          Students
        </button>
      </nav>

      <div className="navbar-user">
        <span>{user?.name || user?.email}</span>
        <button type="button" className="btn btn-secondary btn-sm" onClick={onLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}

export default Navbar;
