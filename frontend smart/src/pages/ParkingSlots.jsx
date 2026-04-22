import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getSlots, bookSlot } from '../services/api';

const ParkingSlots = () => {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);
  const navigate = useNavigate();

  const userStr = localStorage.getItem('user');

  useEffect(() => {
    if (!userStr) {
      navigate('/login');
      return;
    }
    fetchSlots();
    
    // Auto-refresh every 5 seconds
    const intervalId = setInterval(() => {
      fetchSlots(false); // Pass false to avoid showing loading spinner on every tick
    }, 5000);
    
    return () => clearInterval(intervalId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userStr, navigate]);

  const fetchSlots = async (showLoading = true) => {
    try {
      if (showLoading) setLoading(true);
      const data = await getSlots();
      // Map 'empty' to 'available' to match CSS
      const mappedData = data.map(s => ({
        ...s,
        status: s.status === 'empty' ? 'available' : s.status
      }));
      setSlots(mappedData);
    } catch (err) {
      setError('Failed to load parking slots.');
    } finally {
      setLoading(false);
    }
  };

  const handleBook = async (slot) => {
    try {
      setError(null);
      setSuccessMsg(null);
      // Backend requires start_time and end_time. We'll default to a 2-hour window from now.
      const start = new Date();
      const end = new Date(start.getTime() + 2 * 60 * 60 * 1000);
      
      await bookSlot(slot._id, start.toISOString(), end.toISOString());
      setSuccessMsg(`Successfully booked slot ${slot.slot_id}!`);
      
      // Instantly refresh slots after booking
      await fetchSlots(false);
      
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (err) {
      setError(err.message || 'Failed to book slot.');
      setTimeout(() => setError(null), 3000);
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', marginTop: '4rem' }}><h2>Loading slots...</h2></div>;
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Available Parking Slots</h2>
        <button onClick={fetchSlots} className="btn-secondary">Refresh</button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {successMsg && <div className="alert alert-success">{successMsg}</div>}

      <div className="slots-grid">
        {slots.length === 0 && (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', background: 'var(--bg-panel)', borderRadius: 'var(--border-radius-lg)' }}>
            <h3 style={{ color: 'var(--text-secondary)' }}>No slots found in the database.</h3>
            <p style={{ marginTop: '0.5rem' }}>If you are the admin, you can add slots using the backend API: POST /api/slots/add-slot</p>
          </div>
        )}
        {slots.map(slot => (
          <div key={slot._id} className="slot-card">
            <div className="slot-header">
              <span className="slot-id">Slot {slot.slot_id}</span>
              <span className={`status-badge ${slot.status === 'available' ? 'available' : 'occupied'}`}>
                {slot.status}
              </span>
            </div>
            
            <div style={{ marginTop: '1rem' }}>
              {slot.status === 'available' ? (
                <button 
                  className="btn-primary" 
                  style={{ width: '100%' }}
                  onClick={() => handleBook(slot)}
                >
                  Book Now
                </button>
              ) : (
                <button 
                  className="btn-secondary" 
                  style={{ width: '100%' }} 
                  disabled
                >
                  Unavailable
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ParkingSlots;
