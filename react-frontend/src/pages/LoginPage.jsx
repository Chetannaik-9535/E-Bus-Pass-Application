import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { TRANSIT_PHOTOS } from '../data/fallbackData';

/**
 * Login & Registration Page ('/login').
 * Users are redirected here when they click Logout in the Navbar.
 */
export default function LoginPage() {
  const [mode, setMode] = useState('login');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    phone: ''
  });
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const { login, register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const fillDemoUser = () => {
    setMode('login');
    setFormData((prev) => ({
      ...prev,
      email: 'aarav.sharma@gmail.com',
      password: 'demo1234'
    }));
    setErrorMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      let authUser;
      if (mode === 'login') {
        authUser = await login(formData.email, formData.password);
        showToast(`Welcome back, ${authUser.fullName}!`, 'success', 'Signed In');
      } else {
        authUser = await register(formData);
        showToast(`Account created for ${authUser.fullName}.`, 'success', 'Welcome to Digital E-Bus Pass');
      }
      navigate('/');
    } catch (error) {
      setErrorMsg(error.message);
      showToast(error.message, 'error', 'Authentication Error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-enter section">
      <div className="container" style={{ maxWidth: '960px' }}>
        <div className="card grid-2" style={{ overflow: 'hidden', gap: 0 }}>
          {/* Left Authentic Bengaluru Bus Station Image Panel */}
          <div style={{ position: 'relative', minHeight: '440px' }}>
            <img
              src={TRANSIT_PHOTOS.bengaluruBusStand}
              alt="Bengaluru bus terminal with city transit fleet"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(15,41,74,0.35) 0%, rgba(15,41,74,0.92) 100%)',
                padding: '32px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                color: '#ffffff'
              }}
            >
              <span className="hero-badge" style={{ alignSelf: 'flex-start' }}>
                Bengaluru Commuter Portal
              </span>
              <h2 style={{ color: '#ffffff', fontSize: '1.75rem', marginBottom: '8px' }}>
                Manage Your Bengaluru Bus Passes in One Place
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.88)', fontSize: '0.92rem' }}>
                Sign in to auto-fill Aadhaar details, access your QR-Verified Smart Pass, and renew
                passes across Majestic, TTMCs, and IT corridors via UPI.
              </p>
            </div>
          </div>

          {/* Right Form Panel */}
          <div style={{ padding: '36px' }}>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '22px' }}>
              <button
                type="button"
                className={`btn ${mode === 'login' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => {
                  setMode('login');
                  setErrorMsg('');
                }}
                style={{ flex: 1 }}
              >
                Sign In
              </button>
              <button
                type="button"
                className={`btn ${mode === 'register' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => {
                  setMode('register');
                  setErrorMsg('');
                }}
                style={{ flex: 1 }}
              >
                Create Account
              </button>
            </div>

            {errorMsg && <div className="alert alert-error">{errorMsg}</div>}

            <form onSubmit={handleSubmit}>
              {mode === 'register' && (
                <>
                  <div className="form-group">
                    <label className="form-label" htmlFor="authName">Full Name</label>
                    <input
                      id="authName"
                      className="form-input"
                      value={formData.fullName}
                      onChange={(e) => setFormData((p) => ({ ...p, fullName: e.target.value }))}
                      placeholder="Aarav Sharma"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="authPhone">Mobile Number</label>
                    <input
                      id="authPhone"
                      className="form-input"
                      value={formData.phone}
                      onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))}
                      placeholder="+91 98450 23489"
                      required
                    />
                  </div>
                </>
              )}

              <div className="form-group">
                <label className="form-label" htmlFor="authEmail">Email Address</label>
                <input
                  id="authEmail"
                  type="email"
                  className="form-input"
                  value={formData.email}
                  onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                  placeholder="aarav.sharma@gmail.com"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="authPassword">Password</label>
                <input
                  id="authPassword"
                  type="password"
                  className="form-input"
                  value={formData.password}
                  onChange={(e) => setFormData((p) => ({ ...p, password: e.target.value }))}
                  placeholder="Enter password"
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                {loading
                  ? 'Please wait...'
                  : mode === 'login'
                  ? 'Sign In to Digital E-Bus Pass'
                  : 'Register & Continue'}
              </button>
            </form>

            {mode === 'login' && (
              <div style={{ marginTop: '18px', textAlign: 'center' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ width: '100%', fontSize: '0.85rem' }}
                  onClick={fillDemoUser}
                >
                  Fill Demo Commuter Credentials
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
