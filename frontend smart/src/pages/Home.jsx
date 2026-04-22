import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="badge">🚀 Revolutionizing Urban Mobility</div>
          <h1>Smart Parking. <br/> Zero Hassle.</h1>
          <p>
            Experience the future of parking. Find, reserve, and manage your parking spaces with ease.
            No more driving around the block—reserve your spot instantly with our premium platform.
          </p>
          <div className="hero-actions">
            <Link to="/slots">
              <button className="btn-primary hero-btn">
                View Available Slots
              </button>
            </Link>
            {!localStorage.getItem('user') && (
              <>
                <Link to="/login">
                  <button className="btn-secondary hero-btn">
                    User Sign In
                  </button>
                </Link>
                <Link to="/admin-login">
                  <button className="btn-secondary hero-btn" style={{ borderColor: 'var(--accent-primary)', color: 'var(--accent-primary)' }}>
                    Partner / Admin Login
                  </button>
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="section how-it-works">
        <div className="section-header">
          <h2>How It Works</h2>
          <p>Three simple steps to secure your perfect parking spot</p>
        </div>
        <div className="grid-3">
          <div className="glass-card step-card">
            <div className="step-number">1</div>
            <h3>Check Availability</h3>
            <p>View real-time status of all parking slots. Green means available, red means taken.</p>
          </div>
          <div className="glass-card step-card">
            <div className="step-number">2</div>
            <h3>Book Instantly</h3>
            <p>Select your preferred slot and confirm your booking with a single click. No hidden fees.</p>
          </div>
          <div className="glass-card step-card">
            <div className="step-number">3</div>
            <h3>Park wih Ease</h3>
            <p>Arrive at your destination knowing exactly where to park. You can manage bookings anytime.</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section features">
        <div className="section-header">
          <h2>Why Choose SmartPark?</h2>
          <p>Built with cutting-edge technology to make your life easier</p>
        </div>
        <div className="features-grid">
          <div className="feature-item glass-card">
            <div className="feature-icon">⚡</div>
            <h4>Real-Time Sync</h4>
            <p>Our platform syncs live with the backend database. You get up-to-the-second slot availability instantly.</p>
          </div>
          <div className="feature-item glass-card">
            <div className="feature-icon">🔒</div>
            <h4>Secure Authentication</h4>
            <p>Your details are safely managed. Access your bookings from any device securely.</p>
          </div>
          <div className="feature-item glass-card">
            <div className="feature-icon">📱</div>
            <h4>Mobile Optimized</h4>
            <p>Whether on a laptop or a smartphone, the SmartPark interface is perfectly responsive.</p>
          </div>
          <div className="feature-item glass-card">
            <div className="feature-icon">❌</div>
            <h4>Flexible Cancellations</h4>
            <p>Plans change? No problem. Cancel your booking anytime directly from your dashboard.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section">
        <div className="cta-box glass-card">
          <h2>Ready to park smarter?</h2>
          <p>Join thousands of users who have upgraded their parking experience today.</p>
          <Link to="/register">
             <button className="btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.2rem', marginTop: '1.5rem' }}>
               Create Free Account
             </button>
          </Link>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} SmartPark Booking System. Designed for the Future.</p>
      </footer>
    </div>
  );
};

export default Home;
