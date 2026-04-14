import React, { useEffect, useState } from 'react';
import SkeletonCard from '../components/SkeletonCard';

function AllEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/events')
      .then(res => res.json())
      .then(data => {
        console.log('Fetched events:', data); // Debug log
        setEvents(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching events:', err);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <h2>All Events</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {loading && Array(6).fill(null).map((_, i) => (
          <div key={`skel-${i}`} style={{ width: '290px', margin: '10px' }}>
            <SkeletonCard />
          </div>
        ))}
        {!loading && events.length === 0 && <p>No events available.</p>}
        {events.map(event => (
          <div key={event._id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
            <h3>{event.eventName}</h3>
            <p>{event.description}</p>
            {event.posterPath && (
              <img
                src={`http://localhost:5000/${event.posterPath.replace(/\\/g, '/')}.png`}
                alt="Poster"
                style={{ width: '200px', height: 'auto' }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default AllEvents;
