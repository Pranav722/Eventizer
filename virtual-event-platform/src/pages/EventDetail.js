import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from 'framer-motion';
import {
  FaCalendarAlt,
  FaClock,
  FaUsers,
  FaLanguage,
  FaMapMarkerAlt,
  FaTags,
  FaInfoCircle,
  FaUserTie,
  FaVideo,
  FaRegRegistered,
  FaShareAlt,
} from "react-icons/fa";
import "./EventDetail.css";

function EventDetail({ event, onClose }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("about");

  if (!event) return null;

  const handleJoinZoom = () => {
    // Navigate to the meeting route passing the necessary meeting data.
    navigate("/meeting", {
      state: {
        meetingNumber: event.meetingNumber,
        // Provide your Zoom SDK credentials here (or from event if available)
        sdkKey: event.sdkKey || "your_sdk_key_here",
        sdkSecret: event.sdkSecret || "your_sdk_secret_here",
        role: event.role || 0,
        userName: "John Doe", /* Hardcoded or from auth state */
        userEmail: "john@example.com",
        password: event.password,
        leaveUrl: event.leaveUrl || "http://localhost:3000",
      },
    });
  };

  // Determine if online
  const isOnline = event.type?.toLowerCase() === 'online' || event.category === 'Technology' /* fallback logic matching previous mock if needed */ || event.meetingNumber;

  return (
    <motion.div
      className="ed-root"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {/* ─── Hero Banner ────────────────────────────────────── */}
      <button className="ed-back-btn" onClick={() => onClose ? onClose() : navigate(-1)}>
        ← Back
      </button>
      <div className="ed-hero">
        <div className="ed-hero-bg" style={{ backgroundImage: `url(${event.image})` }}></div>
        <div className="ed-hero-content">
          <div className="ed-hero-poster-wrapper">
            <img src={event.image} alt={event.title} className="ed-hero-poster" />
          </div>
          <div className="ed-hero-info">
            <div className="ed-category-badge">
              <FaTags /> {event.category || "Event"}
            </div>
            <h1 className="ed-title">{event.title}</h1>
            <div className="ed-meta-row">
              <span className="ed-meta-item"><FaCalendarAlt /> {event.date}</span>
              <span className="ed-meta-item"><FaClock /> {event.time || "TBA"}</span>
              <span className="ed-meta-item"><FaMapMarkerAlt /> {isOnline ? 'Online / Virtual' : 'In-Person Venue'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Content Area ───────────────────────────────────── */}
      <div className="ed-container">

        {/* Left Column (Tabs + Content) */}
        <div className="ed-main">
          <div className="ed-tabs">
            <button className={`ed-tab ${activeTab === 'about' ? 'active' : ''}`} onClick={() => setActiveTab('about')}>
              <FaInfoCircle /> About Event
            </button>
            <button className={`ed-tab ${activeTab === 'organizer' ? 'active' : ''}`} onClick={() => setActiveTab('organizer')}>
              <FaUserTie /> Organizer
            </button>
            <button className={`ed-tab ${activeTab === 'venue' ? 'active' : ''}`} onClick={() => setActiveTab('venue')}>
              <FaMapMarkerAlt /> Venue Details
            </button>
            <button className={`ed-tab ${activeTab === 'registration' ? 'active' : ''}`} onClick={() => setActiveTab('registration')}>
              <FaRegRegistered /> Registration
            </button>
          </div>

          <div className="ed-tab-content">
            {activeTab === 'about' && (
              <div className="ed-card fadeIn">
                <h3>About The Event</h3>
                <p>Join us for a deep dive into {event.category} related topics. This event is designed to bring together enthusiasts and professionals to share knowledge, network, and explore the latest trends in the industry.</p>
                <div className="ed-highlights">
                  <div className="ed-highlight-item"><FaLanguage /> <span>Language: Hinglish / English</span></div>
                  <div className="ed-highlight-item"><FaUsers /> <span>Age Limit: 16+</span></div>
                </div>
              </div>
            )}

            {activeTab === 'organizer' && (
              <div className="ed-card fadeIn">
                <h3>Organizer Info</h3>
                <div className="ed-org-profile">
                  <div className="ed-org-avatar">
                    {/* Initials fallback */}
                    {event.organizer ? event.organizer.charAt(0).toUpperCase() : "O"}
                  </div>
                  <div className="ed-org-details">
                    <h4>{event.organizer || "Independent Organizer"}</h4>
                    <p>Dedicated to creating memorable and impactful events for the community. Reach out for partnership or sponsorship inquiries.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'venue' && (
              <div className="ed-card fadeIn">
                <h3>Venue Details</h3>
                {isOnline ? (
                  <div className="ed-venue-box online">
                    <FaVideo className="ed-venue-icon" />
                    <div>
                      <h4>Virtual Event</h4>
                      <p>This event will be hosted online. A meeting link will be provided upon registration, or you can join directly from the platform if authenticated.</p>
                    </div>
                  </div>
                ) : (
                  <div className="ed-venue-box offline">
                    <FaMapMarkerAlt className="ed-venue-icon" />
                    <div>
                      <h4>In-Person Venue</h4>
                      <p>Please refer to your ticket for exact venue entry instructions. Parking is available on-site.</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'registration' && (
              <div className="ed-card fadeIn">
                <h3>Registration Info</h3>
                <p>Tickets are selling quickly. Secure your spot today to guarantee access to all sessions and networking events.</p>
                <div className="ed-ticket-box">
                  <div className="ed-ticket-info">
                    <span className="ed-ticket-type">General Admission</span>
                    <span className="ed-ticket-price">Available</span>
                  </div>
                  <button className="ed-btn ed-btn-register">Register Now</button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column (Sidebar CTA) */}
        <aside className="ed-sidebar">
          <div className="ed-cta-card">
            <h3>Ready to Join?</h3>
            <div className="ed-cta-price">Free / Paid Access</div>

            <button className="ed-btn ed-btn-primary">
              Register for Event
            </button>

            {/* Zoom Meeting Button */}
            {event.meetingNumber && (
              <button className="ed-btn ed-btn-zoom" onClick={handleJoinZoom}>
                <FaVideo /> Join Zoom Meeting
              </button>
            )}

            <button className="ed-btn ed-btn-outline">
              <FaShareAlt /> Share Event
            </button>

            <hr className="ed-divider" />

            <div className="ed-guarantee">
              <span>Secure checkout provided by Gatherly.</span>
            </div>
          </div>
        </aside>

      </div>
    </motion.div>
  );
}

export default EventDetail;
