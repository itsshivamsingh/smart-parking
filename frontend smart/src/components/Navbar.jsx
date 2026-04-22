import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M9 8h4a2 2 0 0 1 0 4H9v4" />
        </svg>
        SmartPark
      </Link>
      
      <div className="nav-links">
        <Link to="/" className="nav-link">Home</Link>
        {user?.role === 'admin' && (
          <Link to="/admin" className="nav-link" style={{ color: 'var(--accent-primary)' }}>Admin Portal</Link>
        )}
        <Link to="/slots" className="nav-link">Slots</Link>
        {user ? (
          <>
            <Link to="/bookings" className="nav-link">My Bookings</Link>
            <button onClick={handleLogout} className="btn-secondary" style={{marginLeft: '1rem'}}>
              Logout
            </button>
          </>
        ) : (
          <Link to="/login">
            <button className="btn-primary">Login</button>
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
