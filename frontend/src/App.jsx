import React, { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Scoreboard from './components/Scoreboard'
import EventResults from './components/EventResults'
import Contact from './components/Contact'
import Footer from './components/Footer'
import AdminLogin from './components/AdminLogin'
import RuleBook from './components/RuleBook'
import AllEventScores from './components/AllEventScores'
import PointsTable from './components/PointsTable'
import Gallery from './components/Gallery'
import { io } from 'socket.io-client'

const SERVER = import.meta.env.VITE_SERVER_URL || 'https://yuga-jw5i.onrender.com'
const socket = io(SERVER)

function HomePage({ state, server }) {
  return (
    <>
      <Hero />
      <div id="scoreboard">
        <Scoreboard houses={state.houses} />
      </div>
      <div id="events">
        <EventResults events={state.events} server={server} />
      </div>
      <div id="contact">
        <Contact />
      </div>
    </>
  )
}

// ScrollToTop component to handle scroll restoration
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  const [state, setState] = useState({ 
    houses: { red:0, blue:0, green:0, yellow:0 }, 
    events: [],
    eventStatus: "LIVE" 
  })

  useEffect(() => {
    fetch(SERVER + '/state').then(r => r.json()).then(data => setState(data)).catch(() => {})
    socket.on('update', d => setState(d))
    return () => socket.off('update')
  }, [])

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen text-white mobile-optimized">
        {/* Remove onOpenAdmin from Navbar */}
        <Navbar eventStatus={state.eventStatus} />
        
        <main className="max-w-6xl mx-auto px-4 sm:px-6">
          <Routes>
            <Route path="/" element={<HomePage state={state} server={SERVER} />} />
            <Route path="/rulebook" element={<RuleBook />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/points-table" element={<PointsTable />} />
            <Route path="/admin" element={<AdminLogin server={SERVER} />} />
            <Route path="/all-scores" element={<AllEventScores server={SERVER} />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  )
}