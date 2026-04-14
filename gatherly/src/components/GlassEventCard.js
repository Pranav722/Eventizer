import React from 'react';
import { motion } from 'framer-motion';
import './GlassEventCard.css';

/* ─────────────────────────────────────────────────────────────
   GlassEventCard
   Works with BOTH backend events (from /api/search) and the
   static homepage events. Gracefully falls back for any
   missing field.
───────────────────────────────────────────────────────────── */
function GlassEventCard({ event, onRegister, registered, style }) {
    if (!event) return null;

    /* ── Normalise field names ────────────────────────────────── */
    const name = event.eventName || event.title || 'Untitled Event';
    const category = event.category || event.type || 'General';
    const city = event.city || event.location || 'Venue TBA';
    const startDate = event.startDate || event.date || '';
    const mode = event.mode || (city.toLowerCase() === 'online' ? 'Online' : 'Offline');
    const poster = event.posterPath
        ? `http://localhost:5000/uploads/${event.posterPath}`
        : (event.image || null);

    /* ── Date formatting (e.g. "June 10, 2025") ─────────────── */
    let displayDate = startDate;
    if (startDate && !isNaN(Date.parse(startDate))) {
        displayDate = new Date(startDate).toLocaleDateString('en-IN', {
            day: 'numeric', month: 'long', year: 'numeric'
        });
    }

    const isOnline = mode?.toLowerCase() === 'online';

    return (
        <motion.article
            className="gc-card"
            style={style}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
        >
            {/* ── Poster ─────────────────────────────────────────── */}
            <div className="gc-poster-wrap">
                {poster ? (
                    <img className="gc-poster" src={poster} alt={name} loading="lazy"
                        onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
                ) : null}
                <div className="gc-poster-fallback" style={{ display: poster ? 'none' : 'flex' }}>
                    <span className="gc-poster-icon">🎪</span>
                </div>

                {/* Mode badge — always visible on the poster */}
                <span className={`gc-mode-badge ${isOnline ? 'gc-online' : 'gc-offline'}`}>
                    {isOnline ? '🌐 Online' : '📍 Offline'}
                </span>

                {/* Category tag — bottom-left of poster */}
                <span className="gc-cat-tag">{category}</span>
            </div>

            {/* ── Card Body ──────────────────────────────────────── */}
            <div className="gc-body">
                <h3 className="gc-name">{name}</h3>

                <ul className="gc-meta">
                    {displayDate && (
                        <li className="gc-meta-item">
                            <span className="gc-meta-icon">📅</span>
                            <span>{displayDate}</span>
                        </li>
                    )}
                    <li className="gc-meta-item">
                        <span className="gc-meta-icon">📍</span>
                        <span>{city}</span>
                    </li>
                </ul>

                <div className="gc-footer">
                    {registered ? (
                        <button className="gc-btn gc-btn-done" disabled>✓ Registered</button>
                    ) : (
                        <button className="gc-btn gc-btn-register" onClick={() => onRegister?.(event)}>
                            Register →
                        </button>
                    )}
                </div>
            </div>

            {/* Hover border glow overlay */}
            <div className="gc-glow-border" aria-hidden="true" />
        </motion.article>
    );
}

export default GlassEventCard;
