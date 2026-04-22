import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, registerUser } from '../services/api';

const AdminLogin = () => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState(''); // Only used for registration
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password || (isRegistering && !name)) {
      setError("Please fill in all fields");
      return;
    }
    setLoading(true);
    setError(null);
    setSuccessMsg(null);
    
    try {
      if (isRegistering) {
        // Register Admin
        const data = await registerUser({ name, email, password });
        setSuccessMsg(data.message || 'Admin account created successfully! You can now login.');
        setIsRegistering(false);
      } else {
        // Login Admin
        const data = await login({ email, password });
        // The backend returns { token: "..." }
        // We inject the role parameter since backend doesn't store roles natively
        localStorage.setItem('user', JSON.stringify({ token: data.token, role: 'admin' }));
        navigate('/admin');
      }
    } catch (err) {
      setError(err.message || 'Authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container glass-card" style={{ border: '1px solid var(--accent-primary)' }}>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
        <span className="badge">Partner & Admin Portal</span>
      </div>
      <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>
        {isRegistering ? 'Register as Admin' : 'Admin Login'}
      </h2>
      
      {successMsg && <div className="alert alert-success">{successMsg}</div>}
      {error && <div className="alert alert-error">{error}</div>}
      
      <form onSubmit={handleSubmit}>
        {isRegistering && (
          <div className="form-group">
            <label className="form-label">Admin Name</label>
            <input 
              type="text" 
              className="form-control" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              placeholder="e.g., City Center Parking"
            />
          </div>
        )}
        <div className="form-group">
          <label className="form-label">Email Address</label>
          <input 
            type="email" 
            className="form-control" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            placeholder="admin@parking.com"
          />
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <input 
            type="password" 
            className="form-control" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            placeholder="••••••••"
          />
        </div>
        <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={loading}>
          {loading ? 'Processing...' : (isRegistering ? 'Create Admin Account' : 'Access Admin Panel')}
        </button>
      </form>
      <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-secondary)' }}>
        {isRegistering ? 'Already a partner?' : 'New parking partner?'} 
        <button 
          onClick={() => setIsRegistering(!isRegistering)} 
          style={{ background: 'none', color: 'var(--accent-primary)', fontWeight: '600', marginLeft: '5px', padding: 0 }}
        >
          {isRegistering ? 'Login here' : 'Register here'}
        </button>
      </p>
    </div>
  );
};

export default AdminLogin;
