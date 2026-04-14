import React, { useEffect, useState, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import GlassEventCard from '../components/GlassEventCard';
import SkeletonCard from '../components/SkeletonCard';
import './PagesStyles.css';
import './SearchFilters.css';

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

/* ── Constants ────────────────────────────────────────── */
const CATEGORIES = ["Technology", "Business", "Education", "Finance", "Healthcare", "Books", "Music", "Sports"];
const CITIES = ["Pune", "Mumbai", "Delhi", "Bangalore", "Chennai"];

function SearchResults() {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = useQuery();

  // Initial URL params
  const initialSearch = queryParams.get('query') || '';
  const initialCity = queryParams.get('city') || '';

  // Data state
  const [allEvents, setAllEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter state
  const [searchText, setSearchText] = useState(initialSearch);
  const [filters, setFilters] = useState({
    category: '',
    city: initialCity === 'City' ? '' : initialCity,
    mode: '', // 'Online', 'Offline'
    dateFrom: '',
    dateTo: ''
  });

  /* ── 1. Fetch ALL matching events directly from API ──── */
  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true);
      setError(null);
      try {
        const url = new URL('http://localhost:5000/api/search');
        if (initialSearch) url.searchParams.append('query', initialSearch);

        const res = await fetch(url.toString());
        if (!res.ok) throw new Error('Failed to fetch results');
        setAllEvents(await res.json());
      } catch (err) {
        console.error(err);
        setError('Something went wrong while fetching results.');
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, [initialSearch]); // Reload from backend only when main URL query changes

  /* ── 2. Handle Filter changes ────────────────────────── */
  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: prev[key] === value ? '' : value }));
  };

  const handleClearFilters = () => {
    setFilters({ category: '', city: '', mode: '', dateFrom: '', dateTo: '' });
  };

  const triggerNewSearch = (e) => {
    e.preventDefault();
    if (searchText.trim() !== initialSearch) {
      navigate(`/search?query=${encodeURIComponent(searchText)}`);
    }
  };

  /* ── 3. Client-side filtering logic ──────────────────── */
  const filteredEvents = useMemo(() => {
    return allEvents.filter(event => {
      // Normalised fields
      const evCat = (event.category || event.type || '').toLowerCase();
      const evCity = (event.city || event.location || '').toLowerCase();
      const evMode = (event.mode || (evCity === 'online' ? 'Online' : 'Offline')).toLowerCase();
      const evDate = event.startDate || event.date;

      // Category match
      if (filters.category && !evCat.includes(filters.category.toLowerCase())) return false;

      // City match
      if (filters.city && evCity !== filters.city.toLowerCase()) return false;

      // Mode match
      if (filters.mode && evMode !== filters.mode.toLowerCase()) return false;

      // Date range match
      if (evDate && (filters.dateFrom || filters.dateTo)) {
        const d = new Date(evDate);
        if (filters.dateFrom && d < new Date(filters.dateFrom)) return false;
        if (filters.dateTo && d > new Date(filters.dateTo)) return false;
      }

      return true;
    });
  }, [allEvents, filters]);

  /* ── 4. Active Chips ─────────────────────────────────── */
  const activeChips = Object.entries(filters).filter(([_, v]) => v !== '');

  return (
    <div className="search-page-layout">

      {/* ── Top Header & Prominent Search ────────────────── */}
      <div className="search-page-header">
        <h1 className="search-page-title">
          Explore {initialSearch ? `"${initialSearch}"` : 'All Events'}
        </h1>

        <form className="sp-search-bar" onSubmit={triggerNewSearch}>
          <span className="sp-search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search events, topics, or keywords…"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <button type="submit" className="sp-btn-primary">Search</button>
        </form>
      </div>

      <div className="sp-container">
        {/* ── Left Sidebar Filter Panel ──────────────────── */}
        <aside className="sp-sidebar">
          <div className="sp-filter-header">
            <h3>Filters</h3>
            {activeChips.length > 0 && (
              <button className="sp-clear-btn" onClick={handleClearFilters}>
                Clear all
              </button>
            )}
          </div>

          {/* Mode Chips */}
          <div className="sp-filter-group">
            <h4 className="sp-filter-title">Event Mode</h4>
            <div className="sp-chip-group">
              <button
                className={`sp-chip ${filters.mode === 'Online' ? 'active' : ''}`}
                onClick={() => handleFilterChange('mode', 'Online')}
              >🌐 Online</button>
              <button
                className={`sp-chip ${filters.mode === 'Offline' ? 'active' : ''}`}
                onClick={() => handleFilterChange('mode', 'Offline')}
              >📍 Offline</button>
            </div>
          </div>

          {/* Category Dropdown */}
          <div className="sp-filter-group">
            <h4 className="sp-filter-title">Category</h4>
            <select
              className="sp-select"
              value={filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
            >
              <option value="">All Categories</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* City Dropdown */}
          <div className="sp-filter-group">
            <h4 className="sp-filter-title">City</h4>
            <select
              className="sp-select"
              value={filters.city}
              onChange={(e) => handleFilterChange('city', e.target.value)}
            >
              <option value="">Anywhere</option>
              {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Date Range */}
          <div className="sp-filter-group">
            <h4 className="sp-filter-title">Date Range</h4>
            <div className="sp-date-row">
              <input
                type="date"
                className="sp-date-input"
                value={filters.dateFrom}
                onChange={(e) => handleFilterChange('dateFrom', e.target.value)}
                placeholder="From"
              />
              <span className="sp-date-sep">to</span>
              <input
                type="date"
                className="sp-date-input"
                value={filters.dateTo}
                onChange={(e) => handleFilterChange('dateTo', e.target.value)}
              />
            </div>
          </div>
        </aside>

        {/* ── Main Results Area ─────────────────────────── */}
        <main className="sp-results-area">

          <div className="sp-results-header">
            <div className="sp-results-stats">
              {loading ? 'Searching the Gatherly database…' : (
                <>Showing <strong>{filteredEvents.length}</strong> results</>
              )}
            </div>

            {/* Active filter chips row */}
            {activeChips.length > 0 && (
              <div className="sp-active-filters">
                {activeChips.map(([key, value]) => (
                  <span key={key} className="sp-active-chip">
                    {key === 'dateFrom' ? `After: ${value}` : key === 'dateTo' ? `Before: ${value}` : value}
                    <button onClick={() => handleFilterChange(key, '')}>×</button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Error */}
          {error && (
            <div className="search-empty">
              <div className="search-empty-icon">⚠️</div>
              <h3>Something went wrong</h3>
              <p>{error}</p>
            </div>
          )}

          {/* Loading */}
          {loading && (
            <div className="gc-grid">
              {Array(6).fill(null).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && filteredEvents.length === 0 && (
            <div className="search-empty">
              <div className="search-empty-icon">🔍</div>
              <h3>No match found</h3>
              <p>Try adjusting your search filters or browse all events.</p>
              <button className="sp-btn-outline mt-4" onClick={handleClearFilters}>Clear Filters</button>
            </div>
          )}

          {/* Animated Glass Cards Grid */}
          {!loading && !error && filteredEvents.length > 0 && (
            <div className="gc-grid">
              {filteredEvents.map((event, i) => (
                <GlassEventCard
                  key={event._id || i}
                  event={event}
                  style={{ animationDelay: `${(i % 12) * 50}ms` }}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default SearchResults;
