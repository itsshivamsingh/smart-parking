import React, { useState } from 'react';
import { addSlot } from '../services/api';

const Admin = () => {
  const [slotId, setSlotId] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAddSlot = async (e) => {
    e.preventDefault();
    if (!slotId) {
      setError("Please enter a Slot ID");
      return;
    }
    setLoading(true);
    setError(null);
    setSuccess(null);
    
    try {
      await addSlot(slotId);
      setSuccess(`Slot ${slotId} added successfully to the database!`);
      setSlotId(''); // Reset input field
    } catch (err) {
      setError(err.message || 'Failed to add slot');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container glass-card" style={{ maxWidth: '500px' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '1rem', color: 'var(--accent-primary)' }}>Admin Dashboard</h2>
      <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
        Add new parking slots to the database
      </p>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <form onSubmit={handleAddSlot}>
        <div className="form-group">
          <label className="form-label">Slot ID / Name</label>
          <input 
            type="text" 
            className="form-control" 
            value={slotId} 
            onChange={(e) => setSlotId(e.target.value.toUpperCase())} 
            placeholder="e.g., A1, B2, VIP-1"
          />
        </div>
        <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={loading}>
          {loading ? 'Adding Slot...' : 'Add Parking Slot'}
        </button>
      </form>
    </div>
  );
};

export default Admin;
