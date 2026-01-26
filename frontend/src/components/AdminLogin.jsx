import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminPanel from './AdminPanel'

export default function AdminLogin({ server }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [adminName, setAdminName] = useState('')
  const [selectedEvent, setSelectedEvent] = useState('')
  const [currentAdmin, setCurrentAdmin] = useState(null)
  const [step, setStep] = useState(1)
  const navigate = useNavigate()

  const handleLogin = () => {
    // Call server for authentication (credentials are kept server-side)
    fetch(server + '/admin-login', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ username, password })
    })
      .then(r => r.json())
      .then(res => {
        if (res.ok) {
          if (res.role === 'super') {
            setCurrentAdmin({ type: 'super', username: res.username })
            setStep(3)
            logAction('SUPER_ADMIN_LOGIN', { username: res.username })
          } else if (res.role === 'venue') {
            setCurrentAdmin({ type: 'venue', username: res.username })
            setStep(2)
            logAction('VENUE_ADMIN_LOGIN', { username: res.username })
          }
        } else {
          alert(res.error || 'Invalid credentials')
        }
      })
      .catch(() => alert('Login failed'))
  }

  const handleVenueAdminSetup = () => {
    if (!adminName || !selectedEvent) {
      alert('Please enter your name and select an event')
      return
    }

    // Create a fresh admin object with the new event assignment
    const newAdmin = {
      type: 'venue',
      username: 'venue_admin',
      name: adminName,
      assignedEvent: selectedEvent
    }
    
    setCurrentAdmin(newAdmin)
    setStep(3)
    logAction('VENUE_ADMIN_SETUP', { 
      adminName, 
      assignedEvent: selectedEvent,
      admin: adminName 
    })
  }

  const handleClose = () => {
    navigate('/')
  }

  const logAction = (action, data) => {
    fetch(server + '/log', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        action,
        data,
        timestamp: Date.now(),
        admin: data.admin || (currentAdmin?.username || 'unknown')
      })
    })
  }

  return (
    <div className="min-h-screen py-4 px-2">
      <div className="max-w-4xl mx-auto">
        {/* Header with Back Button */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={handleClose}
            className="bg-gray-800 px-3 py-2 rounded-lg hover:bg-gray-700 transition-all flex items-center gap-2"
          >
            <span className="text-amber-200 text-sm">← Back to Home</span>
          </button>
          <div className="text-center flex-1">
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
              YUGA Admin Portal
            </h1>
            <p className="text-gray-300 text-sm">
              Secure Event Management System
            </p>
          </div>
          <div className="w-16"></div>
        </div>

        <div className="bg-gray-900 border border-gray-700 p-4 md:p-6 rounded-xl">
          {step === 1 && (
            <div className="max-w-md mx-auto space-y-4">
              <div className="text-center mb-4">
                <h2 className="text-xl font-bold text-white mb-1">Admin Login</h2>
                <p className="text-gray-300 text-sm">Enter your credentials</p>
              </div>
              
              <div>
                <label className="text-sm mb-1 block text-gray-300">Username</label>
                <input 
                  value={username} 
                  onChange={e => setUsername(e.target.value)}
                  className="w-full p-3 rounded-lg bg-gray-800 border border-gray-600 focus:border-amber-500 transition-colors"
                  placeholder="Enter username"
                />
              </div>
              
              <div>
                <label className="text-sm mb-1 block text-gray-300">Password</label>
                <input 
                  type="password"
                  value={password} 
                  onChange={e => setPassword(e.target.value)}
                  className="w-full p-3 rounded-lg bg-gray-800 border border-gray-600 focus:border-amber-500 transition-colors"
                  placeholder="Enter password"
                />
              </div>
              
              <button 
                onClick={handleLogin} 
                className="w-full py-3 rounded-lg bg-amber-600 hover:bg-amber-500 transition-all font-bold"
              >
                Login
              </button>
              {/* Note: admin usernames/passwords moved to server-side env */}
            </div>
          )}

          {step === 2 && (
            <div className="max-w-md mx-auto space-y-4">
              <div className="text-center mb-4">
                <h2 className="text-xl font-bold text-white mb-1">Event Assignment</h2>
                <p className="text-gray-300 text-sm">Identify yourself and select event</p>
              </div>

              <div>
                <label className="text-sm mb-1 block text-gray-300">Your Full Name</label>
                <input 
                  value={adminName} 
                  onChange={e => setAdminName(e.target.value)}
                  className="w-full p-3 rounded-lg bg-gray-800 border border-gray-600 focus:border-amber-500"
                  placeholder="Enter your full name"
                />
              </div>
              
              <div>
                <label className="text-sm mb-1 block text-gray-300">Select Assigned Event</label>
                <select 
                  value={selectedEvent} 
                  onChange={e => setSelectedEvent(e.target.value)}
                  className="w-full p-3 rounded-lg bg-gray-800 border border-gray-600 focus:border-amber-500"
                >
                  <option value="">Choose an event...</option>
                  <optgroup label="Rubik's Cube">
                    <option value="RUBIKS_CUBE">Rubik's Cube</option>
                  </optgroup>
                  <optgroup label="Carroms">
                    <option value="CARROMS">Carroms</option>
                  </optgroup>
                  <optgroup label="Chess">
                    <option value="CHESS_BOYS">Chess (Boys)</option>
                    <option value="CHESS_GIRLS">Chess (Girls)</option>
                  </optgroup>
                  <optgroup label="Badminton Singles">
                    <option value="BADMINTON_SINGLES_BOYS">Badminton Singles (Boys)</option>
                    <option value="BADMINTON_SINGLES_GIRLS">Badminton Singles (Girls)</option>
                  </optgroup>
                  <optgroup label="Badminton Doubles">
                    <option value="BADMINTON_DOUBLES_BOYS">Badminton Doubles (Boys)</option>
                    <option value="BADMINTON_DOUBLES_GIRLS">Badminton Doubles (Girls)</option>
                  </optgroup>
                  <optgroup label="Throwball">
                    <option value="THROWBALL_GIRLS">Throwball (Girls)</option>
                  </optgroup>
                  <optgroup label="Athletics - Track Events">
                    <option value="100_METER_RACE_BOYS">100 Meter Race (Boys)</option>
                    <option value="100_METER_RACE_GIRLS">100 Meter Race (Girls)</option>
                    <option value="200_METER_RACE_BOYS">200 Meter Race (Boys)</option>
                    <option value="200_METER_RACE_GIRLS">200 Meter Race (Girls)</option>
                    <option value="400_METER_RACE_BOYS">400 Meter Race (Boys)</option>
                    <option value="400_METER_RACE_GIRLS">400 Meter Race (Girls)</option>
                    <option value="800_METER_RACE_BOYS">800 Meter Race (Boys)</option>
                    <option value="800_METER_RACE_GIRLS">800 Meter Race (Girls)</option>
                    <option value="1500_METER_RACE_BOYS">1500 Meter Race (Boys)</option>
                  </optgroup>
                  <optgroup label="Athletics - Field Events">
                    <option value="TRIPLE_JUMP_BOYS">Triple Jump (Boys)</option>
                    <option value="TRIPLE_JUMP_GIRLS">Triple Jump (Girls)</option>
                    <option value="LONG_JUMP_BOYS">Long Jump (Boys)</option>
                    <option value="LONG_JUMP_GIRLS">Long Jump (Girls)</option>
                    <option value="SHOT_PUT_BOYS">Shot Put (Boys)</option>
                    <option value="SHOT_PUT_GIRLS">Shot Put (Girls)</option>
                    <option value="DISCUS_THROW_BOYS">Discus Throw (Boys)</option>
                    <option value="DISCUS_THROW_GIRLS">Discus Throw (Girls)</option>
                    <option value="JAVELIN_THROW_BOYS">Javelin Throw (Boys)</option>
                    <option value="JAVELIN_THROW_GIRLS">Javelin Throw (Girls)</option>
                  </optgroup>
                  <optgroup label="Athletics - Relay">
                    <option value="4X100_METER_RELAY_BOYS">4x100 Meter Relay (Boys)</option>
                    <option value="4X100_METER_RELAY_GIRLS">4x100 Meter Relay (Girls)</option>
                    <option value="4X100_METER_RELAY_MIXED">4x100 Meter Relay (Mixed)</option>
                  </optgroup>
                  <optgroup label="Cricket">
                    <option value="CRICKET">Cricket</option>
                  </optgroup>
                  <optgroup label="Football">
                    <option value="FOOTBALL">Football</option>
                  </optgroup>
                  <optgroup label="Arm Wrestling">
                    <option value="ARM_WRESTLING_BOYS_70KG">Arm Wrestling Boys (Below 70kg)</option>
                    <option value="ARM_WRESTLING_BOYS_70KG_PLUS">Arm Wrestling Boys (Above 70kg)</option>
                    <option value="ARM_WRESTLING_GIRLS_55KG">Arm Wrestling Girls (Below 55kg)</option>
                    <option value="ARM_WRESTLING_GIRLS_55KG_PLUS">Arm Wrestling Girls (Above 55kg)</option>
                  </optgroup>
                  <optgroup label="Volleyball">
                    <option value="VOLLEYBALL_BOYS">Volleyball (Boys)</option>
                  </optgroup>
                  <optgroup label="5's Football">
                    <option value="FIVES_FOOTBALL">5's Football</option>
                  </optgroup>
                </select>
              </div>
              
              <button 
                onClick={handleVenueAdminSetup} 
                className="w-full py-3 rounded-lg bg-amber-600 hover:bg-amber-500 transition-all font-bold"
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
              setStep={setStep}
              setCurrentAdmin={setCurrentAdmin}
            />
          )}
        </div>
      </div>
    </div>
  )
}