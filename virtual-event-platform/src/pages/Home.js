import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import GlassEventCard from '../components/GlassEventCard';
import SkeletonCard from '../components/SkeletonCard';
import './PagesStyles.css';
import './HomeLanding.css';

/* ─── Static Data ─────────────────────────────────────────── */

const CATEGORIES = [
  { name: "Technology", icon: "💻", count: 142, color: "#7C3AED" },
  { name: "Business", icon: "📈", count: 98, color: "#06B6D4" },
  { name: "Education", icon: "🎓", count: 76, color: "#ec4899" },
  { name: "Finance", icon: "💰", count: 54, color: "#f59e0b" },
  { name: "Healthcare", icon: "🏥", count: 39, color: "#10b981" },
  { name: "Books", icon: "📖", count: 28, color: "#8b5cf6" },
  { name: "Music", icon: "🎵", count: 61, color: "#ef4444" },
  { name: "Sports", icon: "⚽", count: 47, color: "#0ea5e9" },
];

const WHY_ITEMS = [
  { icon: "🔍", title: "Discover Locally & Globally", desc: "Search thousands of events near you or anywhere in the world — webinars, conferences, meetups, and more." },
  { icon: "🚀", title: "Host in Minutes", desc: "Our intuitive 3-step event creation flow lets you go from idea to published event in under 5 minutes." },
  { icon: "🎟️", title: "Free & Paid Ticketing", desc: "Offer free or paid tickets with support for Bank Transfer, UPI, and PayPal — built right in." },
  { icon: "🌐", title: "Online & Offline", desc: "Whether your event is virtual or in-person, Gatherly handles both with equal elegance and power." },
  { icon: "📊", title: "Real-time Attendee Insights", desc: "Track registrations and attendee limits in real time so you're never caught off guard." },
  { icon: "📹", title: "Zoom Integration", desc: "Connect your Zoom account and launch virtual events directly — attendees join in one click." },
];

/* ─── Floating Card (hero background) ─────────────────────── */
const FLOAT_CARDS = [
  { title: "Tech Summit 2025", date: "Jun 10", category: "Technology", style: { top: "12%", left: "4%", animationDelay: "0s", animationDuration: "7s" } },
  { title: "Data Science 101", date: "May 20", category: "Education", style: { top: "60%", left: "2%", animationDelay: "1.5s", animationDuration: "9s" } },
  { title: "Startup Networking", date: "May 2", category: "Business", style: { top: "20%", right: "3%", animationDelay: "0.8s", animationDuration: "8s" } },
  { title: "Finance Summit", date: "Jul 5", category: "Finance", style: { top: "68%", right: "4%", animationDelay: "2s", animationDuration: "10s" } },
  { title: "Book Club Meetup", date: "Apr 25", category: "Books", style: { top: "38%", left: "1%", animationDelay: "3s", animationDuration: "11s" } },
];

/* ─── Main Component ────────────────────────────────────────── */
export default function HomeLanding() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [loaded, setLoaded] = useState(false);
  const [trendingEvents, setTrendingEvents] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const heroRef = useRef(null);

  useEffect(() => {
    let isMounted = true;

    // Fetch live events from API
    fetch('http://localhost:5000/api/search')
      .then(res => res.json())
      .then(data => {
        if (!isMounted) return;

        // 1. Upcoming = all events sorted ascending by date
        const sortedAll = [...data].sort((a, b) => new Date(a.startDate || 0) - new Date(b.startDate || 0));
        setUpcomingEvents(sortedAll.slice(0, 8)); // top 8 for upcoming

        // 2. Trending Logic = Score based on Recency + Hot Category
        const hotCategories = ["technology", "business", "education", "finance", "healthcare"];
        const today = new Date();

        let trending = [...data].sort((a, b) => {
          const dateA = new Date(a.startDate || 0);
          const dateB = new Date(b.startDate || 0);

          let scoreA = 0;
          let scoreB = 0;

          if (hotCategories.includes((a.category || a.type || "").toLowerCase())) scoreA += 50;
          if (hotCategories.includes((b.category || b.type || "").toLowerCase())) scoreB += 50;

          const diffA = dateA - today;
          const diffB = dateB - today;

          // Boost if it's upcoming in the near future (e.g. next 60 days gives more points)
          if (diffA > 0) scoreA += Math.max(0, 100 - (diffA / (1000 * 3600 * 24)));
          if (diffB > 0) scoreB += Math.max(0, 100 - (diffB / (1000 * 3600 * 24)));

          return scoreB - scoreA;
        });

        setTrendingEvents(trending.slice(0, 6)); // top 6 for trending
        setLoaded(true);
      })
      .catch(err => {
        console.error('Failed to fetch events:', err);
        setLoaded(true); // fall back to empty state or stop skeletons
      });

    return () => { isMounted = false; };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/search?query=${encodeURIComponent(search)}`);
  };

  return (
    <div className="hl-root">

      {/* ══════════════════════════════════════════════
          HERO
      ══════════════════════════════════════════════ */}
      <section className="hl-hero" ref={heroRef}>
        {/* Animated gradient orbs */}
        <div className="hl-orb hl-orb-1" />
        <div className="hl-orb hl-orb-2" />
        <div className="hl-orb hl-orb-3" />

        {/* Floating background event cards */}
        {FLOAT_CARDS.map((fc, i) => (
          <div key={i} className="hl-float-card" style={fc.style}>
            <div className="hl-float-badge">{fc.category}</div>
            <div className="hl-float-title">{fc.title}</div>
            <div className="hl-float-date">📅 {fc.date}</div>
          </div>
        ))}

        {/* Hero Content */}
        <div className="hl-hero-content">
          <div className="hl-hero-pill">
            <span className="hl-pill-dot" />
            🎉 &nbsp;Trusted by 1M+ attendees across India
          </div>

          <h1 className="hl-hero-h1">
            Discover and Host<br />
            <span className="hl-gradient-text">Amazing Events</span><br />
            with Gatherly
          </h1>

          <p className="hl-hero-sub">
            Find webinars, conferences, and meetups happening around you.<br />
            Or host your own and reach thousands instantly.
          </p>

          {/* Search Bar */}
          <form className="hl-search-bar" onSubmit={handleSearch}>
            <div className="hl-search-icon">🔍</div>
            <input
              type="text"
              className="hl-search-input"
              placeholder="Search events, topics, or cities…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <button type="submit" className="hl-search-btn">Search Events</button>
          </form>

          {/* CTA Row */}
          <div className="hl-hero-cta">
            <button className="hl-btn-primary" onClick={() => navigate('/events')}>
              🗓️ &nbsp;Explore Events
            </button>
            <button className="hl-btn-outline" onClick={() => navigate('/create-event')}>
              ✦ &nbsp;Create Event
            </button>
          </div>

          {/* Stats Row */}
          <div className="hl-stats-row">
            <div className="hl-stat"><span className="hl-stat-num">10K+</span><span className="hl-stat-lbl">Events Listed</span></div>
            <div className="hl-stat-divider" />
            <div className="hl-stat"><span className="hl-stat-num">500+</span><span className="hl-stat-lbl">Cities Covered</span></div>
            <div className="hl-stat-divider" />
            <div className="hl-stat"><span className="hl-stat-num">1M+</span><span className="hl-stat-lbl">Attendees</span></div>
            <div className="hl-stat-divider" />
            <div className="hl-stat"><span className="hl-stat-num">Free</span><span className="hl-stat-lbl">To Join</span></div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          TRENDING EVENTS
      ══════════════════════════════════════════════ */}
      <div className="hl-section-divider" />
      <section className="hl-section">
        <div className="hl-container">
          <div className="hl-section-hd">
            <div>
              <div className="hl-section-tag">🔥 Hot Right Now</div>
              <h2 className="hl-section-title">Trending Events</h2>
            </div>
            <button className="hl-view-all" onClick={() => navigate('/events')}>View All →</button>
          </div>

          <div className="hl-horizontal-strip">
            {!loaded
              ? Array(4).fill(null).map((_, i) => (
                <div key={`tskel-${i}`} className="hl-horizontal-item" style={{ width: '290px' }}>
                  <SkeletonCard />
                </div>
              ))
              : trendingEvents.length === 0 ? (
                <p style={{ color: 'var(--text-muted)' }}>No trending events available right now.</p>
              ) : trendingEvents.map((ev, i) => (
                <div key={ev._id || ev.id || i} className="hl-horizontal-item">
                  <GlassEventCard
                    event={ev}
                    style={{ animationDelay: `${i * 100}ms` }}
                  />
                </div>
              ))
            }
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          BROWSE BY CATEGORY
      ══════════════════════════════════════════════ */}
      <section className="hl-section hl-section-alt">
        <div className="hl-container">
          <div className="hl-section-hd centered">
            <div className="hl-section-tag">📂 Find Your Scene</div>
            <h2 className="hl-section-title">Browse by Category</h2>
            <p className="hl-section-sub">Explore events curated for every interest and industry</p>
          </div>

          <div className="hl-cat-grid">
            {CATEGORIES.map((cat, i) => (
              <button
                key={cat.name}
                className="hl-cat-card"
                style={{ '--cat-color': cat.color, animationDelay: `${i * 60}ms` }}
                onClick={() => navigate(`/search?query=${cat.name}`)}
              >
                <span className="hl-cat-icon">{cat.icon}</span>
                <span className="hl-cat-name">{cat.name}</span>
                <span className="hl-cat-count">{cat.count} events</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          UPCOMING EVENTS
      ══════════════════════════════════════════════ */}
      <section className="hl-section">
        <div className="hl-container">
          <div className="hl-section-hd">
            <div>
              <div className="hl-section-tag">📅 Don't Miss Out</div>
              <h2 className="hl-section-title">Upcoming Events</h2>
            </div>
            <button className="hl-view-all" onClick={() => navigate('/events')}>View All →</button>
          </div>

          <div className="gc-grid">
            {!loaded
              ? Array(6).fill(null).map((_, i) => <SkeletonCard key={`uskel-${i}`} />)
              : upcomingEvents.length === 0 ? (
                <p style={{ color: 'var(--text-muted)' }}>No upcoming events currently scheduled.</p>
              ) : upcomingEvents.map((ev, i) => (
                <GlassEventCard
                  key={ev._id || ev.id || `upc-${i}`}
                  event={ev}
                  style={{ animationDelay: `${i * 80}ms` }}
                />
              ))
            }
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          WHY GATHERLY
      ══════════════════════════════════════════════ */}
      <section className="hl-section hl-section-alt">
        <div className="hl-container">
          <div className="hl-section-hd centered">
            <div className="hl-section-tag">✦ Built Different</div>
            <h2 className="hl-section-title">Why Choose Gatherly?</h2>
            <p className="hl-section-sub">Everything you need to discover, create, and manage events — in one place.</p>
          </div>

          <div className="hl-why-grid">
            {WHY_ITEMS.map((item, i) => (
              <div key={i} className="hl-why-card" style={{ animationDelay: `${i * 90}ms` }}>
                <div className="hl-why-icon">{item.icon}</div>
                <h3 className="hl-why-title">{item.title}</h3>
                <p className="hl-why-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          BOTTOM CTA BANNER
      ══════════════════════════════════════════════ */}
      <section className="hl-cta-banner">
        <div className="hl-cta-orb-1" />
        <div className="hl-cta-orb-2" />
        <div className="hl-container hl-cta-inner">
          <h2 className="hl-cta-title">Ready to host your next event?</h2>
          <p className="hl-cta-sub">Join thousands of organizers who trust Gatherly to reach their audience.</p>
          <div className="hl-cta-btns">
            <button className="hl-btn-primary" onClick={() => navigate('/create-event')}>
              🚀 &nbsp;Start for Free
            </button>
            <button className="hl-btn-outline-light" onClick={() => navigate('/signup')}>
              Create Account →
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
