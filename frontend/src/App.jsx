import React, { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Scoreboard from './components/Scoreboard'
import EventResults from './components/EventResults'
import Contact from './components/Contact'
import Footer from './components/Footer'
import AdminPanel from './components/AdminPanel'
import RuleBook from './components/RuleBook'
import { io } from 'socket.io-client'

const SERVER = import.meta.env.VITE_SERVER_URL || 'http://localhost:4000' && 'http://10.80.222.107:4000'
const socket = io(SERVER)

function HomePage({ state, setAdminOpen }) {
  return (
    <>
      <Hero />
      <div id="scoreboard">
        <Scoreboard houses={state.houses} />
      </div>
      <div id="events">
        <EventResults events={state.events} />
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
  const [adminOpen, setAdminOpen] = useState(false)

  useEffect(() => {
    fetch(SERVER + '/state').then(r => r.json()).then(data => setState(data)).catch(() => {})
    socket.on('update', d => setState(d))
    return () => socket.off('update')
  }, [])

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen text-white mobile-optimized">
        <Navbar eventStatus={state.eventStatus} onOpenAdmin={() => setAdminOpen(true)} />
        
        <main className="max-w-6xl mx-auto px-6">
          <Routes>
            <Route path="/" element={
              <HomePage state={state} setAdminOpen={setAdminOpen} />
            } />
            <Route path="/rulebook" element={<RuleBook />} />
          </Routes>
        </main>

        <Footer />
        <AdminPanel open={adminOpen} onClose={() => setAdminOpen(false)} server={SERVER} />
      </div>
    </Router>
  )
}