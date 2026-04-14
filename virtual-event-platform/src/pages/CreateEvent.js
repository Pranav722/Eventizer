import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './PagesStyles.css';
import './CreateEvent.css';

function CreateEvent() {
  const [activeStep, setActiveStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [eventMode, setEventMode] = useState('');
  const [posterFile, setPosterFile] = useState(null);
  const [posterName, setPosterName] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    eventName: '', description: '', type: '', mode: '', category: '',
    startDate: '', endDate: '', language: '', venueName: '', venueAddress: '',
    city: '', organizerName: '', organizerEmail: '', contactNumber: '',
    ticketType: '', attendeeLimit: '', registrationDeadline: '',
    googleMapLink: '', paymentMethod: '', beneficiaryName: '',
    accountNumber: '', bankName: '', ifsc: '', upiId: '', paypalEmail: ''
  });

  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPosterFile(file);
      setPosterName(file.name);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (activeStep !== 5) return; // Prevent enter key submitting early

    const requiredFields = ['eventName', 'type', 'mode', 'startDate', 'endDate'];
    for (const field of requiredFields) {
      if (!formData[field]) {
        alert(`Please fill in the ${field} field.`);
        return;
      }
    }

    setSubmitting(true);
    const form = new FormData();
    Object.entries(formData).forEach(([key, value]) => form.append(key, value));
    if (posterFile) form.append('poster', posterFile);

    try {
      const response = await fetch('http://localhost:5000/api/events', { method: 'POST', body: form });
      const result = await response.json();
      if (response.ok) {
        alert('Event created successfully!');
        navigate('/myevents');
      } else {
        console.error(result);
        alert('❌ Failed to create event.');
      }
    } catch (err) {
      console.error('❌ Submission error:', err);
      alert('Error submitting form');
    } finally {
      setSubmitting(false);
    }
  };

  const nextStep = () => setActiveStep(prev => Math.min(prev + 1, 5));
  const prevStep = () => setActiveStep(prev => Math.max(prev - 1, 1));

  const steps = [
    { num: 1, label: "Basics" },
    { num: 2, label: "Schedule" },
    { num: 3, label: "Venue" },
    { num: 4, label: "Ticketing" },
    { num: 5, label: "Poster" }
  ];

  return (
    <div className="wiz-container">
      {/* Header */}
      <div className="wiz-header">
        <h1 className="wiz-title">Create Your Event</h1>
        <p className="wiz-subtitle">Follow the steps to publish your event on Gatherly.</p>
      </div>

      {/* Progress Wizard */}
      <div className="wiz-progress">
        {steps.map((step, index) => (
          <React.Fragment key={step.num}>
            <div className={`wiz-step-item ${activeStep >= step.num ? 'active' : ''} ${activeStep === step.num ? 'current' : ''}`}>
              <div className="wiz-step-circle">
                {activeStep > step.num ? '✓' : step.num}
              </div>
              <span className="wiz-step-label">{step.label}</span>
            </div>
            {index < steps.length - 1 && (
              <div className={`wiz-step-line ${activeStep > step.num ? 'active' : ''}`} />
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="wiz-card">
        <form onSubmit={handleSubmit}>

          {/* ── STEP 1: EVENT BASICS ── */}
          {activeStep === 1 && (
            <div className="wiz-section fade-in">
              <h2 className="wiz-section-title">Event Basics</h2>
              <div className="wiz-grid">
                <div className="wiz-field full">
                  <label className="wiz-label">Event Name *</label>
                  <input className="wiz-input" name="eventName" value={formData.eventName} onChange={handleInputChange} placeholder="e.g. Annual Tech Summit 2025" required autoFocus />
                </div>
                <div className="wiz-field full">
                  <label className="wiz-label">Description</label>
                  <textarea className="wiz-textarea" name="description" value={formData.description} onChange={handleInputChange} placeholder="Describe your event… tell people what to expect." rows={4} />
                </div>
                <div className="wiz-field">
                  <label className="wiz-label">Event Type *</label>
                  <select className="wiz-select" name="type" value={formData.type} onChange={handleInputChange} required>
                    <option value="">Select type</option>
                    <option value="Webinar">Webinar</option>
                    <option value="Conference">Conference</option>
                    <option value="Meetup">Meetup</option>
                  </select>
                </div>
                <div className="wiz-field">
                  <label className="wiz-label">Category</label>
                  <select className="wiz-select" name="category" value={formData.category} onChange={handleInputChange}>
                    <option value="">Select category</option>
                    <option value="Technology">Technology</option>
                    <option value="Education">Education</option>
                    <option value="Business">Business</option>
                    <option value="Finance">Finance</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Books & Literature">Books & Literature</option>
                  </select>
                </div>
                <div className="wiz-field full">
                  <label className="wiz-label">Language</label>
                  <select className="wiz-select" name="language" value={formData.language} onChange={handleInputChange}>
                    <option value="">Select language...</option>
                    <option value="English">English</option>
                    <option value="Hindi">Hindi</option>
                    <option value="Marathi">Marathi</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* ── STEP 2: EVENT SCHEDULE ── */}
          {activeStep === 2 && (
            <div className="wiz-section fade-in">
              <h2 className="wiz-section-title">Date & Time</h2>
              <div className="wiz-grid">
                <div className="wiz-field full">
                  <label className="wiz-label">Event Mode *</label>
                  <div className="wiz-radio-group">
                    <label className={`wiz-radio-box ${eventMode === 'Online' ? 'selected' : ''}`}>
                      <input type="radio" name="mode" value="Online" checked={eventMode === 'Online'} onChange={e => { handleInputChange(e); setEventMode(e.target.value); }} />
                      <div className="wiz-radio-content">
                        <span className="icon">🌐</span>
                        <span>Online (Virtual)</span>
                      </div>
                    </label>
                    <label className={`wiz-radio-box ${eventMode === 'Offline' ? 'selected' : ''}`}>
                      <input type="radio" name="mode" value="Offline" checked={eventMode === 'Offline'} onChange={e => { handleInputChange(e); setEventMode(e.target.value); }} />
                      <div className="wiz-radio-content">
                        <span className="icon">📍</span>
                        <span>Offline (In-Person)</span>
                      </div>
                    </label>
                  </div>
                </div>
                <div className="wiz-field">
                  <label className="wiz-label">Start Date & Time *</label>
                  <input className="wiz-input" type="datetime-local" name="startDate" value={formData.startDate} onChange={handleInputChange} required />
                </div>
                <div className="wiz-field">
                  <label className="wiz-label">End Date & Time *</label>
                  <input className="wiz-input" type="datetime-local" name="endDate" value={formData.endDate} onChange={handleInputChange} required />
                </div>
              </div>
            </div>
          )}

          {/* ── STEP 3: VENUE DETAILS ── */}
          {activeStep === 3 && (
            <div className="wiz-section fade-in">
              <h2 className="wiz-section-title">Venue Details</h2>
              {eventMode === 'Online' ? (
                <div className="wiz-empty-state">
                  <div className="wiz-empty-icon">🌍</div>
                  <h3>Virtual Event</h3>
                  <p>Venue details are not applicable for online events.</p>
                </div>
              ) : (
                <div className="wiz-grid">
                  <div className="wiz-field full">
                    <label className="wiz-label">Venue Name</label>
                    <input className="wiz-input" name="venueName" value={formData.venueName} onChange={handleInputChange} placeholder="e.g. Hyderabad Convention Center" />
                  </div>
                  <div className="wiz-field">
                    <label className="wiz-label">City</label>
                    <input className="wiz-input" name="city" value={formData.city} onChange={handleInputChange} placeholder="e.g. Mumbai" />
                  </div>
                  <div className="wiz-field full">
                    <label className="wiz-label">Full Address</label>
                    <input className="wiz-input" name="venueAddress" value={formData.venueAddress} onChange={handleInputChange} placeholder="Street, Area, Pincode" />
                  </div>
                  <div className="wiz-field full">
                    <label className="wiz-label">Google Maps Link</label>
                    <input className="wiz-input" name="googleMapLink" value={formData.googleMapLink} onChange={handleInputChange} placeholder="https://maps.google.com/..." />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── STEP 4: TICKETING & PAYMENT ── */}
          {activeStep === 4 && (
            <div className="wiz-section fade-in">
              <h2 className="wiz-section-title">Ticketing & Organizers</h2>
              <div className="wiz-grid">
                <div className="wiz-field">
                  <label className="wiz-label">Organizer Name</label>
                  <input className="wiz-input" name="organizerName" value={formData.organizerName} onChange={handleInputChange} placeholder="Your name or org" />
                </div>
                <div className="wiz-field">
                  <label className="wiz-label">Contact Email</label>
                  <input className="wiz-input" type="email" name="organizerEmail" value={formData.organizerEmail} onChange={handleInputChange} placeholder="contact@example.com" />
                </div>
                <div className="wiz-field">
                  <label className="wiz-label">Contact Number</label>
                  <input className="wiz-input" type="tel" name="contactNumber" value={formData.contactNumber} onChange={handleInputChange} placeholder="+91 00000 00000" />
                </div>
                <div className="wiz-divider" />
                <div className="wiz-field">
                  <label className="wiz-label">Ticket Type</label>
                  <select className="wiz-select" name="ticketType" value={formData.ticketType} onChange={handleInputChange}>
                    <option value="">Select ticket type</option>
                    <option value="Free">Free</option>
                    <option value="Paid">Paid</option>
                  </select>
                </div>
                <div className="wiz-field">
                  <label className="wiz-label">Attendee Limit</label>
                  <input className="wiz-input" type="number" name="attendeeLimit" value={formData.attendeeLimit} onChange={handleInputChange} placeholder="e.g. 500" />
                </div>
                <div className="wiz-field full">
                  <label className="wiz-label">Registration Deadline</label>
                  <input className="wiz-input" type="date" name="registrationDeadline" value={formData.registrationDeadline} onChange={handleInputChange} />
                </div>
                <div className="wiz-divider" />
                <div className="wiz-field full">
                  <label className="wiz-label">Payment Collection Method</label>
                  <select className="wiz-select" name="paymentMethod" value={formData.paymentMethod} onChange={e => { handleInputChange(e); setPaymentMethod(e.target.value); }}>
                    <option value="">None (Free Event)</option>
                    <option value="bank">Bank Transfer</option>
                    <option value="upi">UPI</option>
                    <option value="paypal">PayPal</option>
                  </select>
                </div>

                {paymentMethod === 'bank' && (
                  <>
                    <div className="wiz-field">
                      <label className="wiz-label">Beneficiary Name</label>
                      <input className="wiz-input" name="beneficiaryName" value={formData.beneficiaryName} onChange={handleInputChange} />
                    </div>
                    <div className="wiz-field">
                      <label className="wiz-label">Account Number</label>
                      <input className="wiz-input" name="accountNumber" value={formData.accountNumber} onChange={handleInputChange} />
                    </div>
                    <div className="wiz-field">
                      <label className="wiz-label">Bank Name</label>
                      <input className="wiz-input" name="bankName" value={formData.bankName} onChange={handleInputChange} />
                    </div>
                    <div className="wiz-field">
                      <label className="wiz-label">IFSC Code</label>
                      <input className="wiz-input" name="ifsc" value={formData.ifsc} onChange={handleInputChange} />
                    </div>
                  </>
                )}
                {paymentMethod === 'upi' && (
                  <div className="wiz-field full">
                    <label className="wiz-label">UPI ID</label>
                    <input className="wiz-input" name="upiId" value={formData.upiId} onChange={handleInputChange} placeholder="merchant@upi" />
                  </div>
                )}
                {paymentMethod === 'paypal' && (
                  <div className="wiz-field full">
                    <label className="wiz-label">PayPal Email</label>
                    <input className="wiz-input" type="email" name="paypalEmail" value={formData.paypalEmail} onChange={handleInputChange} placeholder="seller@email.com" />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── STEP 5: POSTER UPLOAD ── */}
          {activeStep === 5 && (
            <div className="wiz-section fade-in">
              <h2 className="wiz-section-title">Event Poster</h2>
              <div className="wiz-field full">
                <div className="wiz-upload-zone">
                  <input type="file" accept="image/*" onChange={handleFileChange} />
                  <div className="wiz-upload-icon">🖼️</div>
                  <h3 className="wiz-upload-text">
                    {posterName ? <span style={{ color: '#67e8f9' }}>✓ {posterName}</span> : 'Click or drop image to upload'}
                  </h3>
                  <p className="wiz-upload-sub">Recommended size: 1920x1080px. JPG or PNG up to 5MB.</p>
                </div>
              </div>

              {/* Summary overview before submit */}
              <div className="wiz-summary">
                <div className="wiz-summary-badge">Ready to Publish!</div>
                <h3 className="wiz-summary-name">{formData.eventName || 'Untitled Event'}</h3>
                <p className="wiz-summary-mode">
                  {eventMode === 'Online' ? '🌐 ' : '📍 '}
                  {eventMode || 'No Mode'} • {formData.type || 'No Type'} • {formData.category || 'Uncategorized'}
                </p>
                <p className="wiz-summary-date">
                  📅 {formData.startDate ? new Date(formData.startDate).toLocaleString() : 'Date TBD'}
                </p>
              </div>
            </div>
          )}

          {/* ── ACTION BUTTONS ── */}
          <div className="wiz-actions">
            <div>
              {activeStep > 1 && (
                <button type="button" className="wiz-btn wiz-btn-outline" onClick={prevStep} disabled={submitting}>
                  ← Back
                </button>
              )}
            </div>
            <div>
              {activeStep < 5 ? (
                <button type="button" className="wiz-btn wiz-btn-primary" onClick={nextStep}>
                  Continue →
                </button>
              ) : (
                <button type="submit" className="wiz-btn wiz-btn-submit" disabled={submitting}>
                  {submitting ? 'Publishing...' : '🚀 Publish Event'}
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateEvent;
