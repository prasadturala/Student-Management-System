import React, { useState } from 'react';

function Login({ onLogin }) {
  const [email, setEmail] = useState('admin@school.edu');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedEmail = email.trim();

    if (!trimmedEmail || !password.trim()) {
      setError('Please enter both email and password.');
      return;
    }

    if (password.length < 4) {
      setError('Password must be at least 4 characters long.');
      return;
    }

    setError('');
    onLogin({
      email: trimmedEmail,
      name: trimmedEmail === 'admin@school.edu' ? 'Admin User' : trimmedEmail.split('@')[0],
      role: 'Administrator',
    });
  };

  return (
    <div className="login-wrapper">
      <div className="card login-card">
        <div className="login-header">
          <h1>Student Management System</h1>
          <p className="page-subtitle">Sign in to manage student records</p>
        </div>

        {error && <div className="error-banner">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@school.edu"
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              autoComplete="current-password"
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Sign In
          </button>
        </form>

        <div className="demo-hint">
          Demo credentials prefilled: <strong>admin@school.edu</strong> / <strong>admin123</strong>
        </div>
      </div>
    </div>
  );
}

export default Login;
