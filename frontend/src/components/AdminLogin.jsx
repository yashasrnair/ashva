import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminPanel from './AdminPanel'

const SUPER_ADMINS = {
  'shalvin': 'super_admin_pass_1',
  'yashas': 'super_admin_pass_2'
}

const VENUE_ADMINS = {
  'venue_admin': 'common_venue_password'
}

export default function AdminLogin({ server }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [adminName, setAdminName] = useState('')
  const [selectedEvent, setSelectedEvent] = useState('')
  const [currentAdmin, setCurrentAdmin] = useState(null)
  const [step, setStep] = useState(1) // 1: login, 2: venue admin setup, 3: admin panel
  const navigate = useNavigate()

  const handleLogin = () => {
    // Super admin login
    if (SUPER_ADMINS[username] === password) {
      setCurrentAdmin({ type: 'super', username })
      setStep(3)
      logAction('SUPER_ADMIN_LOGIN', { username })
      return
    }

    // Venue admin login
    if (username === 'venue_admin' && password === VENUE_ADMINS.venue_admin) {
      setCurrentAdmin({ type: 'venue', username: 'venue_admin' })
      setStep(2)
      logAction('VENUE_ADMIN_LOGIN', { username: 'venue_admin' })
      return
    }

    alert('Invalid credentials')
  }

  const handleVenueAdminSetup = () => {
    if (!adminName || !selectedEvent) {
      alert('Please enter your name and select an event')
      return
    }

    setCurrentAdmin(prev => ({ ...prev, name: adminName, assignedEvent: selectedEvent }))
    setStep(3)
    logAction('VENUE_ADMIN_SETUP', { adminName, assignedEvent: selectedEvent })
  }

  const handleClose = () => {
    navigate('/')
  }

  const logAction = (action, data) => {
    // Send log to server
    fetch(server + '/log', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        action,
        data,
        timestamp: Date.now(),
        admin: currentAdmin?.username || 'unknown'
      })
    })
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header with Back Button */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={handleClose}
            className="liquid-glass px-4 py-2 rounded-lg hover:bg-white/10 transition-all flex items-center gap-2"
          >
            <span className="text-amber-200">← Back to Home</span>
          </button>
          <div className="text-center flex-1">
            <h1 className="text-4xl md:text-5xl font-bold lunar-gradient-text mb-4">
              ASHVA Admin Portal
            </h1>
            <p className="text-gray-300 text-lg">
              Secure Event Management System
            </p>
          </div>
          <div className="w-24"></div> {/* Spacer for balance */}
        </div>

        <div className="liquid-glass p-8 rounded-2xl">
          {step === 1 && (
            <div className="max-w-md mx-auto space-y-6">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-white mb-2">Admin Login</h2>
                <p className="text-gray-300">Please enter your credentials</p>
              </div>
              
              <div>
                <label className="text-sm mb-2 block text-gray-300">Username</label>
                <input 
                  value={username} 
                  onChange={e => setUsername(e.target.value)}
                  className="w-full p-3 rounded-lg bg-black/30 border border-amber-600/30 focus:border-amber-400 transition-colors"
                  placeholder="Enter username"
                />
              </div>
              
              <div>
                <label className="text-sm mb-2 block text-gray-300">Password</label>
                <input 
                  type="password"
                  value={password} 
                  onChange={e => setPassword(e.target.value)}
                  className="w-full p-3 rounded-lg bg-black/30 border border-amber-600/30 focus:border-amber-400 transition-colors"
                  placeholder="Enter password"
                />
              </div>
              
              <button 
                onClick={handleLogin} 
                className="w-full py-3 rounded-lg bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 transition-all font-bold"
              >
                Login
              </button>

              {/* Quick Info */}
              <div className="text-xs text-gray-400 text-center mt-6 p-4 liquid-glass rounded-lg">
                <p><strong>Super Admins:</strong> shalvin, yashas</p>
                <p><strong>Venue Admins:</strong> venue_admin / common_venue_password</p>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="max-w-md mx-auto space-y-6">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-white mb-2">Event Assignment</h2>
                <p className="text-gray-300">Please identify yourself and select your event</p>
              </div>

              <div>
                <label className="text-sm mb-2 block text-gray-300">Your Full Name</label>
                <input 
                  value={adminName} 
                  onChange={e => setAdminName(e.target.value)}
                  className="w-full p-3 rounded-lg bg-black/30 border border-amber-600/30 focus:border-amber-400 transition-colors"
                  placeholder="Enter your full name"
                />
              </div>
              
              <div>
                <label className="text-sm mb-2 block text-gray-300">Select Assigned Event</label>
                <select 
                  value={selectedEvent} 
                  onChange={e => setSelectedEvent(e.target.value)}
                  className="w-full p-3 rounded-lg bg-black/30 border border-amber-600/30 focus:border-amber-400 transition-colors"
                >
                  <option value="">Choose an event...</option>
                  <option value="CHESS_BOYS">Chess (Boys)</option>
                  <option value="CHESS_GIRLS">Chess (Girls)</option>
                  <option value="CARROMS">Carroms</option>
                  <option value="RUBIKS_CUBE">Rubik's Cube</option>
                  <option value="BADMINTON_SINGLES_BOYS">Badminton Singles (Boys)</option>
                  <option value="BADMINTON_SINGLES_GIRLS">Badminton Singles (Girls)</option>
                  <option value="BADMINTON_DOUBLES_BOYS">Badminton Doubles (Boys)</option>
                  <option value="BADMINTON_DOUBLES_GIRLS">Badminton Doubles (Girls)</option>
                  <option value="VOLLEYBALL_BOYS">Volleyball (Boys)</option>
                  <option value="FIVES_FOOTBALL">5's Football</option>
                  <option value="THROWBALL_GIRLS">Throwball (Girls)</option>
                  <option value="CRICKET">Cricket</option>
                  <option value="FOOTBALL">Football</option>
                  <option value="ARM_WRESTLING_BOYS_70KG">Arm Wrestling Boys (Below 70kg)</option>
                  <option value="ARM_WRESTLING_BOYS_70KG_PLUS">Arm Wrestling Boys (Above 70kg)</option>
                  <option value="ARM_WRESTLING_GIRLS_55KG">Arm Wrestling Girls (Below 55kg)</option>
                  <option value="ARM_WRESTLING_GIRLS_55KG_PLUS">Arm Wrestling Girls (Above 55kg)</option>
                </select>
              </div>
              
              <button 
                onClick={handleVenueAdminSetup} 
                className="w-full py-3 rounded-lg bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 transition-all font-bold"
              >
                Continue to Admin Panel
              </button>
            </div>
          )}

          {step === 3 && currentAdmin && (
            <AdminPanel 
              admin={currentAdmin}
              server={server}
              onClose={handleClose}
              logAction={logAction}
            />
          )}
        </div>
      </div>
    </div>
  )
}