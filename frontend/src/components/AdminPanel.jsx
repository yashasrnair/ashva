import React, { useState, useEffect, useRef } from 'react'
import html2canvas from 'html2canvas'
import logoImg from '../assets/logo.png'
import textureImg from '../assets/texture/texture.jpg'

export default function AdminPanel({ admin, server, onClose, logAction, setStep, setCurrentAdmin }) {
  const [pendingSubmissions, setPendingSubmissions] = useState([])
  const [activityLogs, setActivityLogs] = useState([])
  const [activeTab, setActiveTab] = useState(admin.type === 'venue' ? 'submit' : 'pending')
  const [submissionData, setSubmissionData] = useState({
    first: { player: '', house: 'red', points: 0 },
    second: { player: '', house: 'red', points: 0 },
    third: { player: '', house: 'red', points: 0 },
    fourth: { player: '', house: 'red', points: 0 }
  })
  const [subCategory, setSubCategory] = useState('main')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [eventStatus, setEventStatus] = useState('LIVE')
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false)
  const [completedEvents, setCompletedEvents] = useState([])
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [justSubmitted, setJustSubmitted] = useState(false)
  const [pendingSubmissionsForEvent, setPendingSubmissionsForEvent] = useState([])
  const [events, setEvents] = useState([])
  const [editingEvent, setEditingEvent] = useState(null)
  const [editingResults, setEditingResults] = useState([])
  
  // --- NEW STATE FOR SOCIAL MEDIA FEATURE ---
  const [houses, setHouses] = useState({ red: 0, blue: 0, green: 0, yellow: 0 })
  const captureRef = useRef(null)
  const [captureMode, setCaptureMode] = useState(null) // 'event' or 'standings'
  const [captureData, setCaptureData] = useState(null) // Data to display in the capture card
  const [captureRatio, setCaptureRatio] = useState('3:4') // '3:4' or '9:16'

  useEffect(() => {
    if (admin.type === 'super') {
      fetchPendingSubmissions()
      fetchActivityLogs()
      fetchEventStatus()
      fetchAllEvents()
      fetchCompletedEvents()
    } else {
      fetchCompletedEvents()
      fetchPendingSubmissionsForEvent()
    }
  }, [admin.type, admin.assignedEvent])

  useEffect(() => {
    // Check if there's a pending submission for this event
    const pendingForThisEvent = pendingSubmissionsForEvent.filter(
      sub => sub.event === admin.assignedEvent && sub.status === 'pending'
    )
    if (pendingForThisEvent.length > 0 && !justSubmitted) {
      // Auto-show the pending submission status
      setJustSubmitted(true)
    }
  }, [pendingSubmissionsForEvent, admin.assignedEvent, justSubmitted])

  const fetchEventStatus = async () => {
    try {
      const res = await fetch(server + '/event-status')
      if (res.ok) {
        const data = await res.json()
        setEventStatus(data.status)
      }
    } catch (error) {
      console.error('Error fetching event status:', error)
    }
  }

  const fetchPendingSubmissions = async () => {
    try {
      setIsRefreshing(true)
      const res = await fetch(server + '/pending-submissions')
      if (res.ok) {
        const data = await res.json()
        setPendingSubmissions(data)
      }
    } catch (error) {
      console.error('Error fetching pending submissions:', error)
    } finally {
      setIsRefreshing(false)
    }
  }

  const fetchPendingSubmissionsForEvent = async () => {
    try {
      const res = await fetch(server + '/pending-submissions')
      if (res.ok) {
        const data = await res.json()
        setPendingSubmissionsForEvent(data)
      }
    } catch (error) {
      console.error('Error fetching pending submissions for event:', error)
    }
  }

  const fetchActivityLogs = async () => {
    try {
      const res = await fetch(server + '/logs')
      if (res.ok) {
        const data = await res.json()
        setActivityLogs(data)
      }
    } catch (error) {
      console.error('Error fetching activity logs:', error)
    }
  }

  const fetchAllEvents = async () => {
    try {
      const res = await fetch(server + '/state')
      if (res.ok) {
        const data = await res.json()
        setEvents(data.events || [])
        // Capture house points for the social media tab
        if(data.houses) setHouses(data.houses) 
      }
    } catch (error) {
      console.error('Error fetching events:', error)
    }
  }

  const fetchCompletedEvents = async () => {
    try {
      const res = await fetch(server + '/state')
      if (res.ok) {
        const data = await res.json()
        // Capture house points for the social media tab
        if(data.houses) setHouses(data.houses)

        // Filter events that have results
        const completed = data.events.filter(event => 
          (event.results && event.results.length > 0) || 
          (event.subCategories && Object.keys(event.subCategories).length > 0)
        ).map(event => event.title)
        setCompletedEvents(completed)
        setEvents(data.events || [])
      }
    } catch (error) {
      console.error('Error fetching completed events:', error)
    }
  }

  const startEditEvent = (eventData) => {
    if (!eventData) return
    const base = (eventData.results && eventData.results.slice(0,4)) || [{player:'',house:'red',points:0},{player:'',house:'red',points:0},{player:'',house:'red',points:0},{player:'',house:'red',points:0}]
    setEditingEvent(eventData.title)
    setEditingResults(base.map(r => ({ player: r.player || '', house: r.house || 'red', points: Number.isFinite(Number(r.points)) ? Number(r.points) : 0 })))
  }

  const cancelEdit = () => {
    setEditingEvent(null)
    setEditingResults([])
  }

  const saveEdit = async (title) => {
    try {
      // Basic client-side validation
      if (editingResults.some(r => !r.player.trim())) {
        alert('Please fill player names for all positions')
        return
      }
      if (editingResults.some(r => !['red','blue','green','yellow'].includes(r.house))) {
        alert('Invalid house selected')
        return
      }
      if (editingResults.some(r => !Number.isFinite(Number(r.points)))) {
        alert('Points must be numeric')
        return
      }

      const res = await fetch(server + '/edit-results', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ eventTitle: title, results: editingResults, admin: admin.username })
      })

      if (res.ok) {
        alert('Event results updated')
        logAction('EVENT_RESULTS_EDITED', { event: title, admin: admin.username })
        cancelEdit()
        fetchAllEvents()
        fetchCompletedEvents()
      } else {
        const err = await res.json()
        alert('Error updating results: ' + (err.error || 'Unknown error'))
      }
    } catch (e) {
      console.error('Edit save error', e)
      alert('Network error updating results')
    }
  }

  const updateEventStatus = async (newStatus) => {
    if (isUpdatingStatus) return
    
    setIsUpdatingStatus(true)
    try {
      const res = await fetch(server + '/update-event-status', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ 
          status: newStatus,
          admin: admin.username 
        })
      })
      
      if (res.ok) {
        setEventStatus(newStatus)
        // Log the action
        logAction('EVENT_STATUS_UPDATE', { status: newStatus })
        alert(`Event status updated to ${newStatus}`)
      } else {
        const error = await res.json()
        alert('Error updating status: ' + (error.error || 'Unknown error'))
      }
    } catch (error) {
      console.error('Status update error:', error)
      alert('Network error updating status')
    } finally {
      setIsUpdatingStatus(false)
    }
  }

  const handleSubmitAndLock = async () => {
    if (isSubmitting) return
    
    // Check if event is already completed
    if (completedEvents.includes(admin.assignedEvent)) {
      alert('This event has already been completed and scored. Cannot submit new results.')
      return
    }
    
    // Check if there's already a pending submission for this event
    const hasPendingSubmission = pendingSubmissionsForEvent.some(
      sub => sub.event === admin.assignedEvent && sub.status === 'pending'
    )
    
    if (hasPendingSubmission) {
      alert('This event already has a pending submission. Please wait for it to be approved or rejected before submitting new results.')
      return
    }
    
    const emptyFields = Object.entries(submissionData).filter(([_, data]) => !data.player.trim())
    if (emptyFields.length > 0) {
      alert('Please fill in all player names')
      return
    }

    setIsSubmitting(true)

    try {
      const pointsMap = { first: 10, second: 5, third: 3, fourth: 1 }
      
      const submission = {
        event: admin.assignedEvent,
        subCategory: subCategory === 'main' ? undefined : subCategory,
        results: Object.entries(submissionData).map(([position, data]) => ({
          position,
          player: data.player.trim(),
          house: data.house,
          points: Number.isFinite(Number(data.points)) ? Number(data.points) : (pointsMap[position] || 0)
        })),
        submittedBy: admin.name || admin.username,
        timestamp: Date.now(),
        status: 'pending'
      }

      // Validate numeric points and order: ensure non-increasing (first >= second >= third >= fourth)
      const numericPoints = submission.results.map(r => Number(r.points))
      if (numericPoints.some(p => !Number.isFinite(p))) {
        alert('Submission error: Please enter valid numeric points for all positions.')
        setIsSubmitting(false)
        return
      }
      for (let i = 0; i < numericPoints.length - 1; i++) {
        if (numericPoints[i] < numericPoints[i + 1]) {
          alert('Submission error: Points must be non-increasing (first >= second >= third >= fourth). Please correct the points.')
          setIsSubmitting(false)
          return
        }
      }

      const res = await fetch(server + '/submit-results', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(submission)
      })

      if (res.ok) {
        const result = await res.json()
        // Show success message and lock the panel
        setJustSubmitted(true)
        // Refresh pending submissions for this event
        fetchPendingSubmissionsForEvent()
        // Log the action
        logAction('RESULTS_SUBMITTED', { 
          event: admin.assignedEvent, 
          subCategory,
          submissionId: result.submissionId 
        })
        
        // Mark event as submitted locally
        setCompletedEvents([...completedEvents, admin.assignedEvent])
      } else {
        const error = await res.json()
        alert('Error submitting results: ' + (error.error || 'Unknown error'))
        setIsSubmitting(false)
      }
    } catch (error) {
      console.error('Submission error:', error)
      alert('Network error submitting results')
      setIsSubmitting(false)
    }
  }

  const handleVerification = async (submissionId, approve) => {
    try {
      const res = await fetch(server + '/verify-submission', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ 
          submissionId, 
          approve, 
          verifiedBy: admin.username 
        })
      })

      if (res.ok) {
        const result = await res.json()
        if (result.message) {
          alert(result.message)
        } else {
          alert(approve ? 'Submission approved and published!' : 'Submission rejected')
        }
        
        // Log the action
        logAction(approve ? 'SUBMISSION_APPROVED' : 'SUBMISSION_REJECTED', { submissionId })
        
        // Refresh all data
        fetchPendingSubmissions()
        fetchAllEvents()
        fetchCompletedEvents()
      } else {
        const error = await res.json()
        alert('Error processing submission: ' + (error.error || 'Unknown error'))
      }
    } catch (error) {
      console.error('Verification error:', error)
      alert('Network error processing submission')
    }
  }

  const handleDeleteEvent = async (eventTitle) => {
    if (window.confirm(`Are you sure you want to delete all results for "${eventTitle}"? This will remove points from houses and hide it from students.`)) {
      try {
        const res = await fetch(server + '/delete-event', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ 
            eventTitle: eventTitle,
            admin: admin.username 
          })
        });
        
        if (res.ok) {
          alert('Event deleted successfully');
          // Refresh all data
          fetchPendingSubmissions();
          fetchAllEvents();
          fetchCompletedEvents();
          // Log the action
          logAction('EVENT_DELETED', { 
            event: eventTitle,
            deletedBy: admin.username 
          });
        } else {
          const error = await res.json();
          alert('Error deleting event: ' + (error.error || 'Unknown error'));
        }
      } catch (error) {
        console.error('Delete error:', error);
        alert('Network error deleting event');
      }
    }
  }

  // --- IMAGE GENERATION LOGIC ---
  const generateImage = async (type, ratio = '3:4', data = null) => {
    setCaptureMode(type)
    setCaptureData(data)
    setCaptureRatio(ratio)

    // Small initial pause to allow React to render the hidden capture DOM
    await new Promise(r => setTimeout(r, 100))

    // Wait for images (logo + texture) inside the capture area to load before capturing
    const waitForImages = (timeout = 3000) => new Promise(resolve => {
      if (!captureRef.current) return resolve()
      const imgs = Array.from(captureRef.current.querySelectorAll('img'))
      const imgPromises = imgs.map(img => new Promise(res => {
        if (img.complete) return res()
        img.onload = res
        img.onerror = res
      }))

      // Also ensure background texture is loaded
      const bgPromise = new Promise(res => {
        if (!textureImg) return res()
        const bg = new Image()
        bg.src = textureImg
        if (bg.complete) return res()
        bg.onload = res
        bg.onerror = res
      })

      const timer = setTimeout(() => resolve(), timeout)
      Promise.all([...imgPromises, bgPromise]).then(() => { clearTimeout(timer); resolve() })
    })

    try {
      await waitForImages(4000)
      if (!captureRef.current) throw new Error('Capture area missing')

      const canvas = await html2canvas(captureRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: false,
        backgroundColor: null
      })

      const image = canvas.toDataURL('image/jpeg', 0.92)
      const link = document.createElement('a')
      link.href = image
      link.download = `yuga-${type}-${String(ratio).replace(':','-')}-${Date.now()}.jpg`
      link.click()
    } catch (error) {
      console.error('Image generation failed:', error)
      alert('Failed to generate image. ' + (error.message || ''))
    } finally {
      setCaptureMode(null)
      setCaptureData(null)
    }
  }

  const getEventSubCategories = (event) => {
      const subCategories = {
        'BADMINTON_SINGLES_BOYS': ['main'],
        'BADMINTON_SINGLES_GIRLS': ['main'],
        'BADMINTON_DOUBLES_BOYS': ['main'],
        'BADMINTON_DOUBLES_GIRLS': ['main'],
        'CHESS_BOYS': ['main'],
        'CHESS_GIRLS': ['main'],
        'ARM_WRESTLING_BOYS_70KG': ['main'],
        'ARM_WRESTLING_BOYS_70KG_PLUS': ['main'],
        'ARM_WRESTLING_GIRLS_55KG': ['main'],
        'ARM_WRESTLING_GIRLS_55KG_PLUS': ['main'],
        'VOLLEYBALL_BOYS': ['main'],
        'FIVES_FOOTBALL': ['main'],
        'CRICKET': ['main'],
        'FOOTBALL': ['main'],
        'THROWBALL_GIRLS': ['main'],
        'RUBIKS_CUBE': ['main'],
        'CARROMS': ['main'],
        // Athletics events - all have only 'main' since boys/girls are separate events
        '100_METER_RACE_BOYS': ['main'],
        '100_METER_RACE_GIRLS': ['main'],
        '200_METER_RACE_BOYS': ['main'],
        '200_METER_RACE_GIRLS': ['main'],
        '400_METER_RACE_BOYS': ['main'],
        '400_METER_RACE_GIRLS': ['main'],
        '800_METER_RACE_BOYS': ['main'],
        '800_METER_RACE_GIRLS': ['main'],
        '1500_METER_RACE_BOYS': ['main'],
        'TRIPLE_JUMP_BOYS': ['main'],
        'TRIPLE_JUMP_GIRLS': ['main'],
        'LONG_JUMP_BOYS': ['main'],
        'LONG_JUMP_GIRLS': ['main'],
        'SHOT_PUT_BOYS': ['main'],
        'SHOT_PUT_GIRLS': ['main'],
        'DISCUS_THROW_BOYS': ['main'],
        'DISCUS_THROW_GIRLS': ['main'],
        'JAVELIN_THROW_BOYS': ['main'],
        'JAVELIN_THROW_GIRLS': ['main'],
        '4X100_METER_RELAY_BOYS': ['main'],
        '4X100_METER_RELAY_GIRLS': ['main'],
        '4X100_METER_RELAY_MIXED': ['main']
      }
      return subCategories[event] || ['main']
    }

  const handleBackToSelection = () => {
    // Reset the admin state completely
    setCurrentAdmin(null)
    setStep(2)
    // Reset form state
    setSubmissionData({
      first: { player: '', house: 'red', points: 0 },
      second: { player: '', house: 'red', points: 0 },
      third: { player: '', house: 'red', points: 0 },
      fourth: { player: '', house: 'red', points: 0 }
    })
    setSubCategory('main')
    setJustSubmitted(false)
    setPendingSubmissionsForEvent([])
  }

  const renderVenueAdminPanel = () => {
    // Check if event is already completed
    const isEventCompleted = completedEvents.includes(admin.assignedEvent)
    
    // Check if there's a pending submission for this event
    const pendingSubmissionForThisEvent = pendingSubmissionsForEvent.find(
      sub => sub.event === admin.assignedEvent && sub.status === 'pending'
    )

    // If there's a pending submission, show pending status
    if (pendingSubmissionForThisEvent && !justSubmitted) {
      return (
        <div className="space-y-6">
          <div className="text-center mb-4">
            <h4 className="text-xl font-bold text-amber-300">Venue Admin Panel</h4>
            <p className="text-sm">Event: <strong>{admin.assignedEvent.replace(/_/g, ' ')}</strong></p>
            <p className="text-gray-300 text-sm">Assigned to: <strong>{admin.name}</strong></p>
          </div>

          <div className="bg-yellow-900/30 border border-yellow-700 p-6 rounded-lg text-center">
            <div className="text-yellow-400 text-5xl mb-4">⏳</div>
            <h5 className="text-xl font-bold text-yellow-300 mb-2">Submission Under Review</h5>
            <p className="text-gray-300 mb-4">
              Your results have been submitted and are currently being reviewed by the super admin.
            </p>
            <div className="bg-gray-800/50 p-4 rounded-lg mb-4">
              <p className="text-sm text-gray-300">
                <span className="font-bold">Event:</span> {admin.assignedEvent.replace(/_/g, ' ')}
              </p>
              <p className="text-sm text-gray-300">
                <span className="font-bold">Submitted by:</span> {pendingSubmissionForThisEvent.submittedBy}
              </p>
              <p className="text-sm text-gray-300">
                <span className="font-bold">Submitted at:</span> {new Date(pendingSubmissionForThisEvent.timestamp).toLocaleString()}
              </p>
              <p className="text-sm text-gray-300">
                <span className="font-bold">Status:</span> <span className="text-yellow-400 font-bold">PENDING REVIEW</span>
              </p>
            </div>
            <p className="text-gray-400 text-sm">
              You cannot submit new results until the current submission is approved or rejected.
              <br />
              Please check back later or contact the super admin.
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <button 
              onClick={handleBackToSelection}
              className="flex-1 py-3 rounded-lg font-bold bg-gray-600 hover:bg-gray-500 transition-all"
            >
              ← Back to Events
            </button>
            <button 
              onClick={() => {
                // Refresh pending status
                fetchPendingSubmissionsForEvent()
                alert('Status refreshed')
              }}
              className="px-4 py-3 rounded-lg bg-amber-600 hover:bg-amber-500 transition-all font-bold"
            >
              🔄 Refresh Status
            </button>
          </div>
        </div>
      )
    }

    // If just submitted, show confirmation screen
    if (justSubmitted) {
      return (
        <div className="space-y-6">
          <div className="text-center mb-4">
            <h4 className="text-xl font-bold text-amber-300">Venue Admin Panel</h4>
            <p className="text-sm">Event: <strong>{admin.assignedEvent.replace(/_/g, ' ')}</strong></p>
            <p className="text-gray-300 text-sm">Assigned to: <strong>{admin.name}</strong></p>
          </div>

          <div className="bg-green-900/30 border border-green-700 p-6 rounded-lg text-center">
            <div className="text-green-400 text-5xl mb-4">📤</div>
            <h5 className="text-xl font-bold text-green-300 mb-2">Results Submitted!</h5>
            <p className="text-gray-300 mb-4">
              Your results have been sent for verification to the super admin.
            </p>
            <div className="bg-gray-800/50 p-4 rounded-lg mb-4">
              <p className="text-sm text-gray-300">
                <span className="font-bold">Event:</span> {admin.assignedEvent.replace(/_/g, ' ')}
              </p>
              <p className="text-sm text-gray-300">
                <span className="font-bold">Submitted by:</span> {admin.name}
              </p>
              <p className="text-sm text-gray-300">
                <span className="font-bold">Time:</span> {new Date().toLocaleTimeString()}
              </p>
              <p className="text-sm text-gray-300">
                <span className="font-bold">Status:</span> <span className="text-yellow-400 font-bold">PENDING REVIEW</span>
              </p>
            </div>
            <p className="text-gray-400 text-sm">
              You will be able to submit new results only after the current submission is approved or rejected.
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <button 
              onClick={handleBackToSelection}
              className="flex-1 py-3 rounded-lg font-bold bg-gray-600 hover:bg-gray-500 transition-all"
            >
              ← Back to Events
            </button>
            <button 
              onClick={onClose}
              className="px-4 py-3 rounded-lg bg-amber-600 hover:bg-amber-500 transition-all font-bold"
            >
              Go to Home
            </button>
          </div>
        </div>
      )
    }

    // If event is completed, show completion screen
    if (isEventCompleted) {
      return (
        <div className="space-y-4">
          <div className="text-center mb-4">
            <h4 className="text-xl font-bold text-amber-300">Venue Admin Panel</h4>
            <p className="text-sm">Event: <strong>{admin.assignedEvent.replace(/_/g, ' ')}</strong></p>
            <p className="text-gray-300 text-sm">Assigned to: <strong>{admin.name}</strong></p>
          </div>

          <div className="bg-green-900/30 border border-green-700 p-6 rounded-lg text-center">
            <div className="text-green-400 text-5xl mb-4">✅</div>
            <h5 className="text-xl font-bold text-green-300 mb-2">Event Completed</h5>
            <p className="text-gray-300 mb-4">
              This event has been completed and results are published.
            </p>
            <div className="bg-gray-800/50 p-4 rounded-lg mb-4">
              <p className="text-sm text-gray-300">
                Results have been verified and published to the main scoreboard.
              </p>
              <p className="text-sm text-gray-300 mt-1">
                Check the main website to see the final standings.
              </p>
            </div>
            <p className="text-gray-400 text-sm">
              You cannot submit new results for completed events.
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <button 
              onClick={handleBackToSelection}
              className="flex-1 py-3 rounded-lg font-bold bg-gray-600 hover:bg-gray-500 transition-all"
            >
              ← Back to Events
            </button>
            <button 
              onClick={onClose}
              className="px-4 py-3 rounded-lg bg-amber-600 hover:bg-amber-500 transition-all font-bold"
            >
              Go to Home
            </button>
          </div>
        </div>
      )
    }

    // Normal submission form
    return (
      <div className="space-y-4">
        <div className="text-center mb-4">
          <h4 className="text-xl font-bold text-amber-300">Venue Admin Panel</h4>
          <p className="text-sm">Event: <strong>{admin.assignedEvent.replace(/_/g, ' ')}</strong></p>
          <p className="text-gray-300 text-sm">Assigned to: <strong>{admin.name}</strong></p>
        </div>

        {/* Sub-category selection */}
        {getEventSubCategories(admin.assignedEvent).length > 1 && (
          <div className="bg-gray-800 p-3 rounded-lg mb-4">
            <label className="text-sm mb-2 block font-semibold">Sub Category</label>
            <select 
              value={subCategory} 
              onChange={e => setSubCategory(e.target.value)}
              className="w-full p-2 rounded-lg bg-gray-700 border border-gray-600"
            >
              {getEventSubCategories(admin.assignedEvent).map(cat => (
                <option key={cat} value={cat}>
                  {cat === 'main' ? 'Main Event' : cat.replace(/_/g, ' ')}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Results submission form */}
        <div className="space-y-3">
          <h5 className="text-lg font-bold text-center mb-3">Submit Results</h5>
          
          {['first', 'second', 'third', 'fourth'].map((position) => (
            <div key={position} className="bg-gray-800 p-3 rounded-lg border border-gray-700">
              <h5 className="font-bold mb-2 capitalize flex items-center gap-2">
                {position === 'first' ? '🥇' : position === 'second' ? '🥈' : position === 'third' ? '🥉' : '4️⃣'}
                {position} Place
              </h5>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs mb-1 block text-gray-300">Player/Team Name</label>
                  <input
                    value={submissionData[position].player}
                    onChange={e => setSubmissionData(prev => ({
                      ...prev,
                      [position]: { ...prev[position], player: e.target.value }
                    }))}
                    className="w-full p-2 rounded-lg bg-gray-700 border border-gray-600"
                    placeholder={`${position} place name`}
                  />
                </div>
                <div>
                  <label className="text-xs mb-1 block text-gray-300">House</label>
                  <select
                    value={submissionData[position].house}
                    onChange={e => setSubmissionData(prev => ({
                      ...prev,
                      [position]: { ...prev[position], house: e.target.value }
                    }))}
                    className="w-full p-2 rounded-lg bg-gray-700 border border-gray-600"
                  >
                    <option value="red">Red House</option>
                    <option value="blue">Blue House</option>
                    <option value="green">Green House</option>
                    <option value="yellow">Yellow House</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs mb-1 block text-gray-300">Points</label>
                  <input
                    type="number"
                    value={submissionData[position].points}
                    onChange={e => setSubmissionData(prev => ({
                      ...prev,
                      [position]: { ...prev[position], points: parseInt(e.target.value) || 0 }
                    }))}
                    className="w-full p-2 rounded-lg bg-gray-700 border border-gray-600"
                    placeholder="Points"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 pt-4">
          <button 
            onClick={handleSubmitAndLock}
            disabled={isSubmitting}
            className={`flex-1 py-3 rounded-lg font-bold transition-all ${
              isSubmitting
                ? 'bg-gray-600 cursor-not-allowed' 
                : 'bg-green-600 hover:bg-green-500'
            }`}
          >
            {isSubmitting ? '⏳ Submitting...' : '📤 Submit for Review'}
          </button>
          <button 
            onClick={handleBackToSelection}
            className="px-4 py-3 rounded-lg bg-gray-600 hover:bg-gray-500 transition-all font-bold"
          >
            ← Back to Events
          </button>
        </div>
      </div>
    )
  }

  const renderSuperAdminPanel = () => (
    <div className="space-y-4">
      <div className="text-center mb-4">
        <h4 className="text-xl font-bold text-amber-300">Super Admin Panel</h4>
        <p className="text-sm text-gray-300">Welcome, <strong>{admin.username}</strong></p>
      </div>

      {/* Status Control in same row as tabs */}
      <div className="bg-gray-800 p-3 rounded-lg mb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h5 className="text-sm font-bold text-white mb-1">Event Status Control</h5>
            <p className="text-xs text-gray-400">
              Current: <span className={`font-bold ${
                eventStatus === 'LIVE' ? 'text-green-400' :
                eventStatus === 'PAUSED' ? 'text-yellow-400' : 'text-red-400'
              }`}>{eventStatus}</span>
            </p>
          </div>
          <div className="flex gap-2">
            {['LIVE', 'PAUSED', 'ENDED'].map((status) => (
              <button
                key={status}
                onClick={() => updateEventStatus(status)}
                disabled={isUpdatingStatus}
                className={`px-3 py-1.5 rounded text-xs font-bold transition-all ${
                  eventStatus === status
                    ? status === 'LIVE' ? 'bg-green-600' :
                      status === 'PAUSED' ? 'bg-yellow-600' : 'bg-red-600'
                    : 'bg-gray-700 hover:bg-gray-600'
                } ${isUpdatingStatus ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex border-b border-gray-700 overflow-x-auto">
        <button
          onClick={() => setActiveTab('pending')}
          className={`px-4 py-2 text-sm font-semibold whitespace-nowrap ${activeTab === 'pending' ? 'text-amber-400 border-b-2 border-amber-400' : 'text-gray-400'}`}
        >
          ⏳ Pending ({pendingSubmissions.length})
        </button>
        <button
          onClick={() => setActiveTab('completed')}
          className={`px-4 py-2 text-sm font-semibold whitespace-nowrap ${activeTab === 'completed' ? 'text-amber-400 border-b-2 border-amber-400' : 'text-gray-400'}`}
        >
          ✅ Completed ({completedEvents.length})
        </button>
        <button
          onClick={() => setActiveTab('social')}
          className={`px-4 py-2 text-sm font-semibold whitespace-nowrap ${activeTab === 'social' ? 'text-amber-400 border-b-2 border-amber-400' : 'text-gray-400'}`}
        >
          📸 Social Media
        </button>
        <button
          onClick={() => setActiveTab('logs')}
          className={`px-4 py-2 text-sm font-semibold whitespace-nowrap ${activeTab === 'logs' ? 'text-amber-400 border-b-2 border-amber-400' : 'text-gray-400'}`}
        >
          📊 Activity Logs
        </button>
        <button
          onClick={() => setActiveTab('allLogs')}
          className={`px-4 py-2 text-sm font-semibold whitespace-nowrap ${activeTab === 'allLogs' ? 'text-amber-400 border-b-2 border-amber-400' : 'text-gray-400'}`}
        >
          📋 All Logs
        </button>
      </div>

      {/* --- NEW SOCIAL MEDIA TAB --- */}
      {activeTab === 'social' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Section 1: Team Standings */}
          <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
            <h5 className="font-bold text-lg text-white mb-2">🏆 Live Standings Card</h5>
              <p className="text-sm text-gray-400 mb-4">Generate a live scoreboard image to share on Instagram/WhatsApp.</p>
              <div className="flex gap-2">
                  <button onClick={() => generateImage('standings', '3:4')} className="flex-1 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg font-bold text-white shadow-lg hover:opacity-90">Post (3:4)</button>
                  <button onClick={() => generateImage('standings', '9:16')} className="flex-1 py-3 bg-gradient-to-r from-pink-600 to-orange-600 rounded-lg font-bold text-white shadow-lg hover:opacity-90">Story (9:16)</button>
              </div>
          </div>

          {/* Section 2: Event Results */}
          <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
            <h5 className="font-bold text-lg text-white mb-2">🥇 Event Result Card</h5>
            <p className="text-sm text-gray-400 mb-4">Generate a winner's card for a specific event.</p>
            
            <div className="space-y-3">
              <label className="text-xs font-bold text-gray-400 uppercase">Select Completed Event</label>
              {completedEvents.length === 0 ? (
                <p className="text-red-400 text-sm">No completed events found.</p>
              ) : (
                <div className="space-y-2">
                  {completedEvents.map(eventTitle => (
                    <div key={eventTitle} className="flex justify-between items-center bg-gray-700 p-2 rounded">
                      <span className="text-sm font-medium truncate flex-1">{eventTitle.replace(/_/g, ' ')}</span>
                      <div className="flex gap-2">
                        <button onClick={() => { const d = events.find(e => e.title === eventTitle); if(d) generateImage('event', '3:4', d) }} className="px-3 py-1 bg-amber-600 hover:bg-amber-500 rounded text-xs font-bold">Post</button>
                        <button onClick={() => { const d = events.find(e => e.title === eventTitle); if(d) generateImage('event', '9:16', d) }} className="px-3 py-1 bg-blue-600 hover:bg-blue-500 rounded text-xs font-bold">Story</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Pending Submissions Tab */}
      {activeTab === 'pending' && (
        <div className="space-y-3">
          <div className="flex justify-between items-center mb-3">
            <div>
              <h5 className="text-sm font-bold text-white">Pending Submissions</h5>
              <p className="text-xs text-gray-400">
                {pendingSubmissions.length} submission{pendingSubmissions.length !== 1 ? 's' : ''} awaiting review
              </p>
            </div>
            <button
              onClick={fetchPendingSubmissions}
              disabled={isRefreshing}
              className="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 rounded-lg text-xs font-bold flex items-center gap-1"
            >
              {isRefreshing ? '🔄 Refreshing...' : '🔄 Refresh'}
            </button>
          </div>
          
          <div className="max-h-[500px] overflow-y-auto">
            {pendingSubmissions.length === 0 ? (
              <div className="text-center py-8 bg-gray-800 rounded-lg">
                <p className="text-gray-400">No pending submissions</p>
                <p className="text-xs text-gray-500 mt-1">All submissions have been processed</p>
              </div>
            ) : (
              pendingSubmissions.map((submission) => (
                <div key={submission.id} className="bg-gray-800 p-3 rounded-lg border border-gray-700 mb-3">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h5 className="font-bold text-amber-300">
                        {submission.event.replace(/_/g, ' ')}
                      </h5>
                      <p className="text-xs text-gray-300">
                        📝 Submitted by: <strong>{submission.submittedBy}</strong>
                      </p>
                      {submission.subCategory && (
                        <p className="text-xs text-gray-300">
                          🏷️ Sub-category: <strong>{submission.subCategory}</strong>
                        </p>
                      )}
                      <p className="text-xs text-gray-400">
                        ⏰ {new Date(submission.timestamp).toLocaleString()}
                      </p>
                    </div>
                    <span className="px-2 py-1 bg-yellow-500 text-yellow-900 rounded-full text-xs font-bold">
                      ⏳ Pending
                    </span>
                  </div>
                  
                  <div className="space-y-2 mb-3">
                    {submission.results.map((result, index) => (
                      <div key={index} className="flex justify-between items-center py-2 px-2 bg-gray-700/50 rounded text-sm">
                        <div className="flex items-center gap-2">
                          <span className="font-bold w-12">
                            {result.position}. 
                            {result.position === 'first' ? '🥇' : 
                             result.position === 'second' ? '🥈' : 
                             result.position === 'third' ? '🥉' : '4️⃣'}
                          </span>
                          <span className="font-semibold truncate max-w-[100px]">{result.player}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                            result.house === 'red' ? 'bg-red-500/20 text-red-300' :
                            result.house === 'blue' ? 'bg-blue-500/20 text-blue-300' :
                            result.house === 'green' ? 'bg-green-500/20 text-green-300' :
                            'bg-yellow-500/20 text-yellow-300'
                          }`}>
                            {result.house.toUpperCase()}
                          </span>
                          <span className="font-bold text-amber-300">
                            {result.points} pts
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleVerification(submission.id, true)}
                      className="flex-1 py-2 bg-green-600 hover:bg-green-500 rounded-lg font-bold text-sm flex items-center justify-center gap-1"
                    >
                      ✅ Approve
                    </button>
                    <button
                      onClick={() => handleVerification(submission.id, false)}
                      className="flex-1 py-2 bg-red-600 hover:bg-red-500 rounded-lg font-bold text-sm flex items-center justify-center gap-1"
                    >
                      ❌ Reject
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Completed Events Tab */}
      {activeTab === 'completed' && (
        <div className="space-y-3">
          <div className="flex justify-between items-center mb-3">
            <div>
              <h5 className="text-sm font-bold text-white">Completed Events</h5>
              <p className="text-xs text-gray-400">
                {completedEvents.length} event{completedEvents.length !== 1 ? 's' : ''} published and visible to students
              </p>
            </div>
            <button
              onClick={fetchCompletedEvents}
              className="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 rounded-lg text-xs font-bold flex items-center gap-1"
            >
              🔄 Refresh
            </button>
          </div>
          
          <div className="max-h-[500px] overflow-y-auto">
            {completedEvents.length === 0 ? (
              <div className="text-center py-8 bg-gray-800 rounded-lg">
                <p className="text-gray-400">No completed events yet</p>
                <p className="text-xs text-gray-500 mt-1">Approved events will appear here</p>
              </div>
            ) : (
              completedEvents.map((eventTitle, index) => {
                // Find the full event data from events
                const eventData = events.find(e => e.title === eventTitle);
                return (
                  <div key={index} className="bg-gray-800 p-3 rounded-lg border border-gray-700 mb-3">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <h5 className="font-bold text-green-300">
                          {eventTitle.replace(/_/g, ' ')}
                        </h5>
                        <p className="text-xs text-gray-400">
                          ✅ Published and visible to students
                        </p>
                      </div>
                      <span className="px-2 py-1 bg-green-500 text-green-900 rounded-full text-xs font-bold">
                        ✅ Live
                      </span>
                    </div>
                    
                    {eventData && (
                      <div className="space-y-2 mb-3">
                        {/* Show main results */}
                        {eventData.results && eventData.results.slice(0, 4).map((result, idx) => (
                          <div key={idx} className="flex justify-between items-center py-2 px-2 bg-gray-700/50 rounded text-sm">
                            <div className="flex items-center gap-2">
                              <span className="font-bold w-8">
                                {idx + 1}.
                                {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : '4️⃣'}
                              </span>
                              <span className="font-semibold truncate max-w-[100px]">{result.player}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                                result.house === 'red' ? 'bg-red-500/20 text-red-300' :
                                result.house === 'blue' ? 'bg-blue-500/20 text-blue-300' :
                                result.house === 'green' ? 'bg-green-500/20 text-green-300' :
                                'bg-yellow-500/20 text-yellow-300'
                              }`}>
                                {result.house.toUpperCase()}
                              </span>
                              <span className="font-bold text-amber-300">
                                {result.points} pts
                              </span>
                            </div>
                          </div>
                        ))}
                        
                        {/* Show sub-categories if any */}
                        {eventData.subCategories && Object.entries(eventData.subCategories).map(([key, subCat]) => (
                          <div key={key} className="pl-4 border-l border-gray-600 mt-2">
                            <h6 className="text-xs text-amber-300 font-bold mb-1">{subCat.title}</h6>
                            {subCat.results && subCat.results.slice(0, 4).map((result, idx) => (
                              <div key={idx} className="flex justify-between items-center py-1 px-2 bg-gray-700/30 rounded text-xs">
                                <div className="flex items-center gap-2">
                                  <span className="font-bold w-6">{idx + 1}.</span>
                                  <span className="truncate max-w-[80px]">{result.player}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className={`px-1 py-0.5 rounded text-xs font-bold ${
                                    result.house === 'red' ? 'bg-red-500/20 text-red-300' :
                                    result.house === 'blue' ? 'bg-blue-500/20 text-blue-300' :
                                    result.house === 'green' ? 'bg-green-500/20 text-green-300' :
                                    'bg-yellow-500/20 text-yellow-300'
                                  }`}>
                                    {result.house.toUpperCase()}
                                  </span>
                                  <span className="font-bold text-amber-300 text-xs">
                                    {result.points} pts
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>
                    )}
                    
                    <div className="flex gap-2">
                      {admin.type === 'super' && (
                        <>
                          {!editingEvent || editingEvent !== eventTitle ? (
                            <button
                              onClick={() => startEditEvent(eventData)}
                              className="py-2 px-3 bg-blue-600 hover:bg-blue-500 rounded-lg font-bold text-sm flex items-center justify-center gap-1"
                            >
                              ✏️ Edit Results
                            </button>
                          ) : (
                            <div className="flex gap-2">
                              <button
                                onClick={() => saveEdit(eventTitle)}
                                className="py-2 px-3 bg-green-600 hover:bg-green-500 rounded-lg font-bold text-sm flex items-center justify-center gap-1"
                              >
                                💾 Save
                              </button>
                              <button
                                onClick={cancelEdit}
                                className="py-2 px-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-bold text-sm flex items-center justify-center gap-1"
                              >
                                ✖️ Cancel
                              </button>
                            </div>
                          )}
                        </>
                      )}
                      <button
                        onClick={() => handleDeleteEvent(eventTitle)}
                        className="flex-1 py-2 bg-red-600 hover:bg-red-500 rounded-lg font-bold text-sm flex items-center justify-center gap-1"
                      >
                        🗑️ Delete Event
                      </button>
                    </div>

                    {/* Inline editor for superadmin */}
                    {editingEvent === eventTitle && (
                      <div className="mt-3 bg-gray-900 p-3 rounded">
                        {editingResults.map((r, idx) => (
                          <div key={idx} className="flex gap-2 items-center mb-2">
                            <div className="w-6 font-bold">{idx+1}.</div>
                            <input value={r.player} onChange={e => {
                                const copy = [...editingResults]; copy[idx].player = e.target.value; setEditingResults(copy)
                              }} placeholder="Player name" className="flex-1 p-2 bg-gray-800 border border-gray-700 rounded" />
                            <select value={r.house} onChange={e => { const copy = [...editingResults]; copy[idx].house = e.target.value; setEditingResults(copy) }} className="p-2 bg-gray-800 border border-gray-700 rounded">
                              <option value="red">Red</option>
                              <option value="blue">Blue</option>
                              <option value="green">Green</option>
                              <option value="yellow">Yellow</option>
                            </select>
                            <input value={r.points} onChange={e => { const copy = [...editingResults]; copy[idx].points = Number(e.target.value); setEditingResults(copy) }} type="number" className="w-24 p-2 bg-gray-800 border border-gray-700 rounded" />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Activity Logs Tab */}
      {activeTab === 'logs' && (
        <div className="space-y-2 max-h-[500px] overflow-y-auto">
          {activityLogs.length === 0 ? (
            <div className="text-center py-8 bg-gray-800 rounded-lg">
              <p className="text-gray-400">No activity logs yet</p>
            </div>
          ) : (
            activityLogs.slice().reverse().map((log, index) => (
              <div key={index} className="bg-gray-800 p-3 rounded-lg border border-gray-700">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                        log.action.includes('LOGIN') ? 'bg-blue-500/20 text-blue-300' :
                        log.action.includes('APPROVED') ? 'bg-green-500/20 text-green-300' :
                        log.action.includes('REJECTED') ? 'bg-red-500/20 text-red-300' :
                        log.action.includes('STATUS') ? 'bg-purple-500/20 text-purple-300' :
                        log.action.includes('SUBMITTED') ? 'bg-amber-500/20 text-amber-300' :
                        log.action.includes('DELETED') ? 'bg-red-500/20 text-red-300' :
                        'bg-gray-500/20 text-gray-300'
                      }`}>
                        {log.action.replace(/_/g, ' ')}
                      </span>
                      <span className="text-xs text-gray-400">
                        {new Date(log.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-300">
                      Admin: <strong>{log.admin}</strong>
                    </p>
                    {log.data && Object.keys(log.data).length > 0 && (
                      <div className="mt-1 p-2 bg-gray-700/50 rounded text-xs">
                        <pre className="text-gray-400 whitespace-pre-wrap break-words">
                          {JSON.stringify(log.data, null, 2)}
                        </pre>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* All Logs Tab */}
      {activeTab === 'allLogs' && (
        <div className="space-y-2 max-h-[500px] overflow-y-auto">
          <div className="flex justify-between items-center mb-3">
            <h5 className="text-sm font-bold text-white">Complete Activity Logs</h5>
            <div className="flex gap-2">
              <button
                onClick={fetchActivityLogs}
                className="px-3 py-1 bg-amber-600 hover:bg-amber-500 rounded-lg text-xs"
              >
                🔄 Refresh
              </button>
              <button
                onClick={async () => {
                  if (window.confirm('Clear all logs?')) {
                    try {
                      await fetch(server + '/clear-logs', { method: 'POST' })
                      fetchActivityLogs()
                      alert('Logs cleared')
                    } catch (error) {
                      alert('Failed to clear logs')
                    }
                  }
                }}
                className="px-3 py-1 bg-red-600 hover:bg-red-500 rounded-lg text-xs"
              >
                🗑️ Clear
              </button>
            </div>
          </div>
          
          {activityLogs.length === 0 ? (
            <div className="text-center py-8 bg-gray-800 rounded-lg">
              <p className="text-gray-400">No activity logs yet</p>
            </div>
          ) : (
            activityLogs.slice().reverse().map((log, index) => (
              <div key={index} className="bg-gray-800 p-3 rounded-lg border border-gray-700">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                        log.action.includes('LOGIN') ? 'bg-blue-500/20 text-blue-300' :
                        log.action.includes('APPROVED') ? 'bg-green-500/20 text-green-300' :
                        log.action.includes('REJECTED') ? 'bg-red-500/20 text-red-300' :
                        log.action.includes('STATUS') ? 'bg-purple-500/20 text-purple-300' :
                        log.action.includes('SUBMITTED') ? 'bg-amber-500/20 text-amber-300' :
                        log.action.includes('DELETED') ? 'bg-red-500/20 text-red-300' :
                        'bg-gray-500/20 text-gray-300'
                      }`}>
                        {log.action.replace(/_/g, ' ')}
                      </span>
                      <span className="text-xs text-gray-400">
                        {new Date(log.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-300">
                      Admin: <strong>{log.admin}</strong>
                    </p>
                    {log.data && Object.keys(log.data).length > 0 && (
                      <div className="mt-1 p-2 bg-gray-700/50 rounded text-xs">
                        <pre className="text-gray-400 whitespace-pre-wrap break-words">
                          {JSON.stringify(log.data, null, 2)}
                        </pre>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      <div className="flex justify-between pt-4 border-t border-gray-700">
        <button 
          onClick={onClose}
          className="px-4 py-2 rounded-lg bg-gray-600 hover:bg-gray-500 transition-all font-bold text-sm"
        >
          ← Back to Home
        </button>
        <button 
          onClick={() => {
            logAction('ADMIN_LOGOUT', { username: admin.username })
            onClose()
          }}
          className="px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 transition-all font-bold text-sm"
        >
          🔓 Logout
        </button>
      </div>
    </div>
  )

  // --- HIDDEN CAPTURE STAGE (CUSTOM DESIGN) ---
  const renderCaptureStage = () => {
    if (!captureMode) return null

    // Dimensions
    const width = 1080
    const height = captureRatio === '3:4' ? 1440 : 1920

    // Styles for colored text
    const textColors = {
      red: 'text-red-500',
      blue: 'text-blue-500',
      green: 'text-green-500',
      yellow: 'text-yellow-500'
    }

    // Gold Gradient Style (Inline to ensure capture works)
    const goldGradient = {
      background: 'linear-gradient(180deg, #f9f297 0%, #e0ab3d 29%, #f9f39a 76%, #b78a43 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      position: 'relative',
      lineHeight : "1"
    }

    return (
      <div style={{ position: 'fixed', top: '-9999px', left: '-9999px' }}>
        <div 
          ref={captureRef}
          className="flex flex-col relative overflow-hidden text-white"
          style={{ 
            width: `${width}px`, 
            height: `${height}px`,
            fontFamily: 'sans-serif',
            background: 'radial-gradient(ellipse at 20% 10%, #3a0a0a 0%, #270c0cd7 45%), radial-gradient(ellipse at 80% 90%, #21100bff 0%, #910505ff 50%)'
          }}
        >
          {/* Texture Overlay */}
          <div className="absolute inset-0 z-0" style={{
            backgroundImage: `url(${textureImg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.30,
            mixBlendMode: 'overlay'
          }}></div>

          {/* Header */}
          <div className="relative z-10 pt-16 pb-8 flex flex-col items-center">
            <img src={logoImg} alt="Logo" className="w-32 h-32 object-contain drop-shadow-2xl mb-6" />
            <h1 className="text-7xl font-black uppercase tracking-tighter mb-2 text-center" style={goldGradient}>
              YUGA 2026
            </h1>
            <p className="text-2xl text-gray-300 font-bold tracking-[0.4em] uppercase opacity-80">Annual Sports Meet</p>
          </div>

          {/* Content */}
          <div className="relative z-10 flex-1 px-16 py-8 flex flex-col justify-center">
            
            {/* EVENT RESULT CARD */}
            {captureMode === 'event' && captureData && (
              <>
                <div className="mb-12 text-center border-b-2 border-white/10 pb-8">
                  <h2 className="text-5xl font-black uppercase leading-tight text-white drop-shadow-lg" style={goldGradient}>
                    {captureData.title.replace(/_/g, ' ')}
                  </h2>
                </div>

                <div className="space-y-6">
                  {/* Winner */}
                  {captureData.results[0] && (
                    <div className="flex items-center bg-gradient-to-r from-yellow-900/60 to-gray-900/60 border-l-8 border-yellow-500 p-8 rounded-r-2xl shadow-2xl backdrop-blur-md mb-8">
                      <div className="text-8xl mr-8">🥇</div>
                      <div className="flex-1">
                        <p className="text-yellow-400 font-bold uppercase tracking-widest text-lg mb-1">Winner</p>
                        <h3 className={`text-6xl font-black mb-2 ${textColors[captureData.results[0].house] || 'text-white'}`}>{captureData.results[0].player}</h3>
                        <div className="flex items-center gap-4">
                          <span className={`text-3xl font-bold uppercase ${textColors[captureData.results[0].house]}`}>
                            {captureData.results[0].house} HOUSE
                          </span>
                          <span className="text-3xl font-bold text-gray-400">• {captureData.results[0].points} pts</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Runners Up */}
                  <div className="space-y-4">
                    {captureData.results.slice(1, 4).map((res, i) => (
                      <div key={i} className="flex items-center bg-gray-800/40 border-l-4 border-gray-600 p-6 rounded-r-xl">
                        <div className="text-5xl font-bold text-gray-400 w-24 text-center mr-4">
                          {i === 0 ? '2nd' : i === 1 ? '3rd' : '4th'}
                        </div>
                        <div className="flex-1">
                          <h4 className={`text-4xl font-bold mb-1 ${textColors[res.house] || 'text-white'}`}>{res.player}</h4>
                          <div className="flex justify-between items-center pr-4">
                            <span className={`text-2xl font-bold uppercase ${textColors[res.house]}`}>
                              {res.house} House
                            </span>
                            <span className="text-2xl text-gray-400 font-bold">{res.points} pts</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* STANDINGS CARD */}
            {captureMode === 'standings' && (
              <>
                <div className="text-center mb-12">
                  <h2 className="text-6xl font-black text-white uppercase tracking-tighter" style={goldGradient}>Leaderboard</h2>
                  <div className="w-40 h-2 bg-amber-500 mx-auto mt-4 rounded-full"></div>
                </div>

                <div className="space-y-6">
                  {[
                    { color: 'red', name: 'Red House', points: houses.red, border: 'border-red-600', text: 'text-red-500', bg: 'bg-red-900/20' },
                    { color: 'blue', name: 'Blue House', points: houses.blue, border: 'border-blue-600', text: 'text-blue-500', bg: 'bg-blue-900/20' },
                    { color: 'green', name: 'Green House', points: houses.green, border: 'border-green-600', text: 'text-green-500', bg: 'bg-green-900/20' },
                    { color: 'yellow', name: 'Yellow House', points: houses.yellow, border: 'border-yellow-500', text: 'text-yellow-500', bg: 'bg-yellow-900/20' },
                  ]
                  .sort((a,b) => b.points - a.points)
                  .map((house, i) => (
                    <div key={house.color} className={`relative flex items-center justify-between p-8 rounded-2xl border-2 ${house.border} ${house.bg} backdrop-blur-sm overflow-hidden`}>
                      <div className="absolute -left-4 font-black text-9xl opacity-10 italic">{i+1}</div>
                      <div className="relative z-10 flex items-center gap-6">
                        <div className="text-5xl font-bold text-white bg-white/10 w-16 h-16 flex items-center justify-center rounded-lg">#{i+1}</div>
                        <h3 className={`text-5xl font-black uppercase tracking-wide ${house.text}`}>{house.name}</h3>
                      </div>
                      <div className="relative z-10 text-right">
                        <span className="text-7xl font-black text-white tracking-tighter">{house.points}</span>
                        <p className="text-xl text-gray-400 uppercase font-bold text-right">Points</p>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Footer */}
          <div className="relative z-10 p-8 flex justify-center items-center bg-black/30 border-t border-white/10">
            <p className="text-gray-400 font-mono text-xl">Generated at {new Date().toLocaleString()}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      {admin.type === 'venue' ? renderVenueAdminPanel() : renderSuperAdminPanel()}
      {renderCaptureStage()}
    </div>
  )
}