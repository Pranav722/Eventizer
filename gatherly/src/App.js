import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import PageTransition from './components/PageTransition';

import Home from './pages/Home';
import Webinars from './pages/Webinars';
import Conferences from './pages/Conferences';
import Meetups from './pages/Meetups';
import ListYourEvent from './pages/ListYourEvent';
import Offers from './pages/Offers';
import GiftCards from './pages/GiftCards';
import Signup from './pages/Signup';
import Login from './pages/Login';

import MyEvents from './pages/MyEvents';
import RecordedVideos from './pages/RecordedVideo';

import CreateEvent from './pages/CreateEvent';
import AdminDashboard from './pages/AdminDashboard';
import AllEvents from './pages/AllEvents';
import Meeting from './meeting.js'; // ✅ Make sure it's imported once
// import ZoomMeeting from './pages/ZoomMeeting'; // ✅ Make sure it's imported once
import SearchResults from './pages/SearchResults.js';
import './App.css';

function AnimatedRoutes({ payload }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Login /></PageTransition>} />
        <Route path="/login" element={<PageTransition><Login /></PageTransition>} />
        <Route path="/home" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/admin" element={<PageTransition><AdminDashboard /></PageTransition>} />
        <Route path="/webinars" element={<PageTransition><Webinars /></PageTransition>} />
        <Route path="/conferences" element={<PageTransition><Conferences /></PageTransition>} />
        <Route path="/meetups" element={<PageTransition><Meetups /></PageTransition>} />
        <Route path="/listyourevent" element={<PageTransition><ListYourEvent /></PageTransition>} />
        <Route path="/offers" element={<PageTransition><Offers /></PageTransition>} />
        <Route path="/giftcards" element={<PageTransition><GiftCards /></PageTransition>} />
        <Route path="/signup" element={<PageTransition><Signup /></PageTransition>} />
        <Route path="/myevents" element={<PageTransition><MyEvents /></PageTransition>} />
        <Route path="/create-event" element={<PageTransition><CreateEvent /></PageTransition>} />
        <Route path="/events" element={<PageTransition><AllEvents /></PageTransition>} />
        <Route path="/recorded-videos" element={<PageTransition><RecordedVideos /></PageTransition>} />
        <Route path="/search" element={<PageTransition><SearchResults /></PageTransition>} />
        <Route path="/meeting" element={<PageTransition><Meeting payload={payload} /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {

  const payload = {
    sdkKey: "rAv_eE0WQXeVwuKknVbnSQ",
    sdkSecret: "QjEX2B1ppWhs6W127324v8KE736BV7WB",
    meetingNumber: "89753305986",
    role: 0,
    userName: "Gatherly User",
    userEmail: "user@example.com",
    password: "1rn4rV",
    leaveUrl: "http://localhost:3000/meeting"
  };

  return (
    <Router>
      <div className="App">
        <Header />
        <div className="content">
          <AnimatedRoutes payload={payload} />
        </div>
      </div>
    </Router>
  );
}

export default App;
