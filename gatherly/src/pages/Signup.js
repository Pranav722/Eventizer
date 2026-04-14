import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './PagesStyles.css';

function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '', email: '', password: '', confirmPassword: '',
    phoneNumber: '', agreeTerms: false
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords don't match!");
      return;
    }
    setLoading(true);
    setError('');
    try {
      const response = await fetch('http://localhost:5000/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setFormData({ fullName: '', email: '', password: '', confirmPassword: '', phoneNumber: '', agreeTerms: false });
        navigate('/login');
      } else {
        const err = await response.json();
        setError(err.error || 'Signup failed. Please try again.');
      }
    } catch (err) {
      setError('Something went wrong. Try again later.');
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
          <h2 className="auth-headline">Start your journey<br />with great events.</h2>
          <p className="auth-subtext">
            Create your free account and unlock access to thousands of events across India.
          </p>
          <ul className="auth-features">
            <li>✦ Free to join & attend events</li>
            <li>✦ Get notified about trending events</li>
            <li>✦ Host and manage your own events</li>
            <li>✦ Connect with 1M+ attendees</li>
          </ul>
        </div>
        <div className="auth-left-orb" />
      </div>

      {/* Right Panel — Form */}
      <div className="auth-right">
        <div className="auth-card">
          <div className="auth-card-header">
            <h1 className="auth-title">Create account</h1>
            <p className="auth-subtitle">Join the Gatherly community today</p>
          </div>

          {error && <div className="auth-error">{error}</div>}

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="floating-group">
              <input type="text" id="fullName" name="fullName" className="floating-input"
                placeholder=" " value={formData.fullName} onChange={handleChange} required />
              <label htmlFor="fullName" className="floating-label">Full Name</label>
            </div>

            <div className="floating-group">
              <input type="email" id="email" name="email" className="floating-input"
                placeholder=" " value={formData.email} onChange={handleChange} required />
              <label htmlFor="email" className="floating-label">Email Address</label>
            </div>

            <div className="floating-group">
              <input type="tel" id="phoneNumber" name="phoneNumber" className="floating-input"
                placeholder=" " value={formData.phoneNumber} onChange={handleChange} required />
              <label htmlFor="phoneNumber" className="floating-label">Phone Number</label>
            </div>

            <div className="auth-form-row">
              <div className="floating-group">
                <input type="password" id="password" name="password" className="floating-input"
                  placeholder=" " value={formData.password} onChange={handleChange}
                  required minLength="8" />
                <label htmlFor="password" className="floating-label">Password</label>
              </div>

              <div className="floating-group">
                <input type="password" id="confirmPassword" name="confirmPassword" className="floating-input"
                  placeholder=" " value={formData.confirmPassword} onChange={handleChange}
                  required minLength="8" />
                <label htmlFor="confirmPassword" className="floating-label">Confirm Password</label>
              </div>
            </div>

            <label className="checkbox-label terms-check">
              <input type="checkbox" name="agreeTerms" checked={formData.agreeTerms}
                onChange={handleChange} required />
              <span className="custom-checkbox" />
              I agree to the{' '}
              <a href="/terms" className="auth-link">Terms of Service</a>{' '}
              and{' '}
              <a href="/privacy" className="auth-link">Privacy Policy</a>
            </label>

            <button type="submit" className="btn-auth-submit" disabled={loading}>
              {loading ? <span className="btn-spinner" /> : 'Create Free Account'}
            </button>
          </form>

          <div className="auth-footer-text">
            Already have an account?{' '}
            <Link to="/login" className="auth-link">Sign in →</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;