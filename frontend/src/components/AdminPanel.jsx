import React, { useState } from 'react'

export default function AdminPanel({ open, onClose, server }){
  const [pass, setPass] = useState('')
  const [authed, setAuthed] = useState(false)
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [player, setPlayer] = useState('')
  const [house, setHouse] = useState('red')
  const [points, setPoints] = useState(10)
  const [eventId, setEventId] = useState('')

  if(!open) return null

  const tryLogin = () => {
    // simple client-side gating - in prod replace with real auth
    if(pass === 'ashva-admin') setAuthed(true)
    else alert('wrong password')
  }

  const createEvent = async ()=>{
    const res = await fetch(server + '/event', { method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify({ title, desc }) })
    if(res.ok){ setTitle(''); setDesc(''); alert('event created'); }
  }

  const award = async ()=>{
    if(!eventId) return alert('provide event id')
    const res = await fetch(server + '/award', { method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify({ eventId: Number(eventId), player, house, points: Number(points) }) })
    if(res.ok){ setPlayer(''); setPoints(10); alert('points awarded') }
  }

  return (
    <div className="fixed inset-0 z-40 flex items-start justify-center p-6">
      <div className="absolute inset-0 bg-black/60" onClick={onClose}></div>
      <div className="liquid-glass p-6 rounded-xl z-50 w-full max-w-2xl">
        <div className="flex items-center justify-between">
          <h3 className="text-xl">Admin Panel</h3>
          <button onClick={onClose} className="px-3 py-1 rounded-md">Close</button>
        </div>

        {!authed ? (
          <div className="mt-4">
            <p className="mb-2 text-sm">Enter admin password</p>
            <input value={pass} onChange={e=> setPass(e.target.value)} className="w-full p-2 rounded-md bg-transparent border" />
            <div className="mt-3 flex gap-2">
              <button onClick={tryLogin} className="px-4 py-2 rounded-md">Login</button>
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            <div>
              <h4 className="text-sm mb-1">Create event</h4>
              <input className="w-full p-2 rounded-md bg-transparent border" placeholder="title" value={title} onChange={e=> setTitle(e.target.value)} />
              <textarea className="w-full p-2 rounded-md bg-transparent border mt-2" placeholder="desc" value={desc} onChange={e=> setDesc(e.target.value)} />
              <div className="mt-2">
                <button onClick={createEvent} className="px-4 py-2 rounded-md">Create</button>
              </div>
            </div>

            <div>
              <h4 className="text-sm mb-1">Award points</h4>
              <input className="w-full p-2 rounded-md bg-transparent border" placeholder="event id" value={eventId} onChange={e=> setEventId(e.target.value)} />
              <input className="w-full p-2 rounded-md bg-transparent border mt-2" placeholder="player name" value={player} onChange={e=> setPlayer(e.target.value)} />
              <div className="mt-2 flex gap-2">
                <select value={house} onChange={e=> setHouse(e.target.value)} className="p-2 rounded-md bg-transparent border">
                  <option value="red">Red</option>
                  <option value="blue">Blue</option>
                  <option value="green">Green</option>
                  <option value="yellow">Yellow</option>
                </select>
                <input value={points} onChange={e=> setPoints(e.target.value)} className="p-2 rounded-md bg-transparent border" />
              </div>
              <div className="mt-2">
                <button onClick={award} className="px-4 py-2 rounded-md">Award</button>
              </div>
            </div>

            // Add this to your AdminPanel component inside the authed section:
            <div>
              <h4 className="text-sm mb-1">Event Status</h4>
              <select className="w-full p-2 rounded-md bg-transparent border">
                <option value="LIVE">LIVE</option>
                <option value="PAUSED">PAUSED</option>
                <option value="ENDED">ENDED</option>
              </select>
            </div>

            <div className="text-xs text-gray-300">Password for demo: <code>ashva-admin</code></div>
          </div>
        )}
      </div>
    </div>
  )
}