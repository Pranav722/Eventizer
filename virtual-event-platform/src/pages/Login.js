import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './PagesStyles.css';

function Login() {
  const [formData, setFormData] = useState({ email: '', password: '', rememberMe: false });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await fetch('http://localhost:5000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email, password: formData.password })
      });
      const data = await response.json();
      if (response.ok) {
        if (data.user.email === 'admin@123.aiml') {
          navigate('/admin');
        } else {
          navigate('/home');
        }
      } else {
        setError(data.error || 'Login failed. Please try again.');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      {/* Left Panel */}
      <div className="auth-left">
        <div className="auth-left-content">
          <div className="auth-logo">⚡ Gatherly</div>
          <h2 className="auth-headline">Your world of events<br />starts here.</h2>
          <p className="auth-subtext">
            Join thousands of attendees discovering webinars, conferences, and meetups every day.
          </p>
          <div className="auth-stats">
            <div className="auth-stat"><strong>10K+</strong><span>Events</span></div>
            <div className="auth-stat"><strong>500+</strong><span>Cities</span></div>
            <div className="auth-stat"><strong>1M+</strong><span>Attendees</span></div>
          </div>
        </div>
        <div className="auth-left-orb" />
      </div>

      {/* Right Panel — Form */}
      <div className="auth-right">
        <div className="auth-card">
          <div className="auth-card-header">
            <h1 className="auth-title">Welcome back</h1>
            <p className="auth-subtitle">Sign in to your Gatherly account</p>
          </div>

          {error && <div className="auth-error">{error}</div>}

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="floating-group">
              <input
                type="email"
                id="email"
                name="email"
                className="floating-input"
                placeholder=" "
                value={formData.email}
                onChange={handleChange}
                required
                autoComplete="email"
              />
              <label htmlFor="email" className="floating-label">Email Address</label>
            </div>

            <div className="floating-group">
              <input
                type="password"
                id="password"
                name="password"
                className="floating-input"
                placeholder=" "
                value={formData.password}
                onChange={handleChange}
                required
              />
              <label htmlFor="password" className="floating-label">Password</label>
            </div>

            <div className="form-options">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                />
                <span className="custom-checkbox" />
                Remember me
              </label>
              <Link to="/forgot-password" className="forgot-link">Forgot password?</Link>
            </div>

            <button type="submit" className="btn-auth-submit" disabled={loading}>
              {loading ? <span className="btn-spinner" /> : 'Sign In'}
            </button>
          </form>

          <div className="auth-divider"><span>or</span></div>

          <div className="auth-footer-text">
            Don't have an account?{' '}
            <Link to="/signup" className="auth-link">Create one for free →</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;