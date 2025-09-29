import React, { useEffect, useState, useRef } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Scoreboard from './components/Scoreboard'
import EventResults from './components/EventResults'
import Contact from './components/Contact'
import Footer from './components/Footer'
import AdminPanel from './components/AdminPanel'
import { io } from 'socket.io-client'

const SERVER = import.meta.env.VITE_SERVER_URL || 'http://localhost:4000'
const socket = io(SERVER)

export default function App(){
  const [state, setState] = useState({ houses: { red:0, blue:0, green:0, yellow:0 }, events: [] })
  const [adminOpen, setAdminOpen] = useState(false)

  useEffect(()=>{
    fetch(SERVER + '/state').then(r=>r.json()).then(data=> setState(data)).catch(()=>{})
    socket.on('update', d => setState(d))
    return ()=> socket.off('update')
  },[])

  return (
    <div className="min-h-screen text-white bg-ashva-hero mobile-optimized">
      <Navbar onOpenAdmin={()=> setAdminOpen(true)} />
      
      <main className="max-w-6xl mx-auto px-6">
        <Hero />
        <Scoreboard houses={state.houses} />
        <EventResults events={state.events} />
        <Contact />
      </main>

      <Footer />

      <AdminPanel open={adminOpen} onClose={()=> setAdminOpen(false)} server={SERVER} />
    </div>
  )
}