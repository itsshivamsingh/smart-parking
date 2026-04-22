import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { cancelBooking, getMyBookings } from '../services/api';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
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
    fetchMyBookings();

    // Auto-refresh every 5 seconds
    const intervalId = setInterval(() => {
      fetchMyBookings(false); // Pass false to avoid showing loading spinner on every tick
    }, 5000);

    return () => clearInterval(intervalId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userStr, navigate]);

  const fetchMyBookings = async (showLoading = true) => {
    try {
      if (showLoading) setLoading(true);
      const data = await getMyBookings();
      setBookings(data);
    } catch (err) {
      setError('Failed to load your bookings.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (bookingId) => {
    try {
      setError(null);
      setSuccessMsg(null);
      await cancelBooking(bookingId);
      
      setSuccessMsg(`Booking canceled successfully.`);
      // Instantly refresh bookings after cancellation
      await fetchMyBookings(false);
      
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (err) {
      setError(err.message || 'Failed to cancel booking.');
      setTimeout(() => setError(null), 3000);
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', marginTop: '4rem' }}><h2>Loading bookings...</h2></div>;
  }

  return (
    <div>
      <h2 style={{ marginBottom: '2rem' }}>My Bookings</h2>

      {error && <div className="alert alert-error">{error}</div>}
      {successMsg && <div className="alert alert-success">{successMsg}</div>}

      {bookings.length === 0 ? (
        <div className="glass-card" style={{ textAlign: 'center' }}>
          <h3 style={{ color: 'var(--text-secondary)' }}>You don't have any bookings yet.</h3>
          <button className="btn-primary" style={{ marginTop: '1rem' }} onClick={() => navigate('/slots')}>
            Find a Parking Spot
          </button>
        </div>
      ) : (
        <div className="slots-grid">
          {bookings.map(booking => (
            <div key={booking._id} className="slot-card">
              <div className="slot-header">
                <span className="slot-id">Booking #{String(booking._id).slice(-4)}</span>
                <span className="status-badge available">Active</span>
              </div>
              
              <div style={{ margin: '1rem 0', color: 'var(--text-secondary)' }}>
                <p><strong>Slot:</strong> {booking.slot_id?.slot_id || 'Unknown'}</p>
                <p><strong>Start:</strong> {new Date(booking.start_time).toLocaleString()}</p>
                <p><strong>End:</strong> {new Date(booking.end_time).toLocaleString()}</p>
              </div>
              
              <button 
                className="btn-danger" 
                style={{ width: '100%' }}
                onClick={() => handleCancel(booking._id)}
              >
                Cancel Booking
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
