import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AdminPanel({ admin, server, onClose, logAction }) {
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

  useEffect(() => {
    if (admin.type === 'super') {
      fetchPendingSubmissions()
      fetchActivityLogs()
    }
  }, [admin.type])

  const fetchPendingSubmissions = async () => {
    try {
      const res = await fetch(server + '/pending-submissions')
      if (res.ok) {
        const data = await res.json()
        setPendingSubmissions(data)
      } else {
        console.error('Failed to fetch pending submissions')
      }
    } catch (error) {
      console.error('Error fetching pending submissions:', error)
    }
  }

  const fetchActivityLogs = async () => {
    try {
      const res = await fetch(server + '/logs')
      if (res.ok) {
        const data = await res.json()
        setActivityLogs(data)
      } else {
        console.error('Failed to fetch activity logs')
      }
    } catch (error) {
      console.error('Error fetching activity logs:', error)
    }
  }

  const handleSubmission = async () => {
    if (isSubmitting) return
    
    // Validate form
    const emptyFields = Object.entries(submissionData).filter(([_, data]) => !data.player.trim())
    if (emptyFields.length > 0) {
      alert('Please fill in all player names')
      return
    }

    setIsSubmitting(true)

    try {
      // Calculate points based on position (you can customize this)
      const pointsMap = { first: 10, second: 5, third: 3, fourth: 1 }
      
      const submission = {
        event: admin.assignedEvent,
        subCategory: subCategory === 'main' ? undefined : subCategory,
        results: Object.entries(submissionData).map(([position, data]) => ({
          position,
          player: data.player.trim(),
          house: data.house,
          points: data.points || pointsMap[position] || 0
        })),
        submittedBy: admin.name || admin.username,
        timestamp: Date.now(),
        status: 'pending'
      }

      const res = await fetch(server + '/submit-results', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(submission)
      })

      if (res.ok) {
        const result = await res.json()
        alert('Results submitted for verification! Submission ID: ' + result.submissionId)
        logAction('RESULTS_SUBMITTED', { 
          event: admin.assignedEvent, 
          subCategory,
          submissionId: result.submissionId 
        })
        
        // Reset form
        setSubmissionData({
          first: { player: '', house: 'red', points: 0 },
          second: { player: '', house: 'red', points: 0 },
          third: { player: '', house: 'red', points: 0 },
          fourth: { player: '', house: 'red', points: 0 }
        })
      } else {
        const error = await res.json()
        alert('Error submitting results: ' + (error.error || 'Unknown error'))
      }
    } catch (error) {
      console.error('Submission error:', error)
      alert('Network error submitting results')
    } finally {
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
        alert(approve ? 'Submission approved and published!' : 'Submission rejected')
        logAction(approve ? 'SUBMISSION_APPROVED' : 'SUBMISSION_REJECTED', { submissionId })
        fetchPendingSubmissions()
      } else {
        const error = await res.json()
        alert('Error processing submission: ' + (error.error || 'Unknown error'))
      }
    } catch (error) {
      console.error('Verification error:', error)
      alert('Network error processing submission')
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
      'ARM_WRESTLING_GIRLS_55KG_PLUS': ['main']
    }
    return subCategories[event] || ['main']
  }

  const renderVenueAdminPanel = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h4 className="text-2xl font-bold text-amber-300">Venue Admin Panel</h4>
        <p className="text-lg">Event: <strong>{admin.assignedEvent.replace(/_/g, ' ')}</strong></p>
        <p className="text-gray-300">Assigned to: <strong>{admin.name}</strong></p>
      </div>

      {/* Sub-category selection */}
      {getEventSubCategories(admin.assignedEvent).length > 1 && (
        <div className="liquid-glass p-4 rounded-lg">
          <label className="text-sm mb-2 block font-semibold">Sub Category</label>
          <select 
            value={subCategory} 
            onChange={e => setSubCategory(e.target.value)}
            className="w-full p-3 rounded-lg bg-black/30 border border-amber-600/30"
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
      <div className="space-y-4">
        <h5 className="text-xl font-bold text-center mb-4">Submit Results</h5>
        
        {['first', 'second', 'third', 'fourth'].map((position) => (
          <div key={position} className="liquid-glass p-4 rounded-lg border border-amber-600/20">
            <h5 className="font-bold text-lg mb-3 capitalize flex items-center gap-2">
              {position === 'first' ? '🥇' : position === 'second' ? '🥈' : position === 'third' ? '🥉' : '4️⃣'}
              {position} Place
            </h5>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-sm mb-2 block text-gray-300">Player/Team Name</label>
                <input
                  value={submissionData[position].player}
                  onChange={e => setSubmissionData(prev => ({
                    ...prev,
                    [position]: { ...prev[position], player: e.target.value }
                  }))}
                  className="w-full p-3 rounded-lg bg-black/30 border border-amber-600/30"
                  placeholder={`Enter ${position} place name`}
                />
              </div>
              <div>
                <label className="text-sm mb-2 block text-gray-300">House</label>
                <select
                  value={submissionData[position].house}
                  onChange={e => setSubmissionData(prev => ({
                    ...prev,
                    [position]: { ...prev[position], house: e.target.value }
                  }))}
                  className="w-full p-3 rounded-lg bg-black/30 border border-amber-600/30"
                >
                  <option value="red">Red House</option>
                  <option value="blue">Blue House</option>
                  <option value="green">Green House</option>
                  <option value="yellow">Yellow House</option>
                </select>
              </div>
              <div>
                <label className="text-sm mb-2 block text-gray-300">Points Awarded</label>
                <input
                  type="number"
                  value={submissionData[position].points}
                  onChange={e => setSubmissionData(prev => ({
                    ...prev,
                    [position]: { ...prev[position], points: parseInt(e.target.value) || 0 }
                  }))}
                  className="w-full p-3 rounded-lg bg-black/30 border border-amber-600/30"
                  placeholder="Points"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-4 pt-4">
        <button 
          onClick={handleSubmission}
          disabled={isSubmitting}
          className={`flex-1 py-4 rounded-lg font-bold text-lg transition-all ${
            isSubmitting 
              ? 'bg-gray-600 cursor-not-allowed' 
              : 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500'
          }`}
        >
          {isSubmitting ? '⏳ Submitting...' : '📤 Submit for Verification'}
        </button>
        <button 
          onClick={onClose}
          className="px-6 py-4 rounded-lg bg-gray-600 hover:bg-gray-500 transition-all font-bold"
        >
          ← Back
        </button>
      </div>
    </div>
  )

  const renderSuperAdminPanel = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h4 className="text-2xl font-bold text-amber-300">Super Admin Panel</h4>
        <p className="text-lg text-gray-300">Welcome, <strong>{admin.username}</strong></p>
      </div>

      {/* Tab Navigation */}
      <div className="flex border-b border-amber-600/30">
        <button
          onClick={() => setActiveTab('pending')}
          className={`flex-1 py-3 font-semibold ${activeTab === 'pending' ? 'text-amber-400 border-b-2 border-amber-400' : 'text-gray-400'}`}
        >
          ⏳ Pending ({pendingSubmissions.length})
        </button>
        <button
          onClick={() => setActiveTab('logs')}
          className={`flex-1 py-3 font-semibold ${activeTab === 'logs' ? 'text-amber-400 border-b-2 border-amber-400' : 'text-gray-400'}`}
        >
          📊 Activity Logs
        </button>
      </div>

      {/* Pending Submissions Tab */}
      {activeTab === 'pending' && (
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {pendingSubmissions.length === 0 ? (
            <div className="text-center py-8 liquid-glass rounded-lg">
              <p className="text-gray-400 text-lg">No pending submissions</p>
              <p className="text-sm text-gray-500 mt-2">All submissions have been processed</p>
            </div>
          ) : (
            pendingSubmissions.map((submission) => (
              <div key={submission.id} className="liquid-glass p-4 rounded-lg border border-amber-600/20">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h5 className="font-bold text-lg text-amber-300">
                      {submission.event.replace(/_/g, ' ')}
                    </h5>
                    <p className="text-sm text-gray-300">
                      📝 Submitted by: <strong>{submission.submittedBy}</strong>
                    </p>
                    {submission.subCategory && (
                      <p className="text-sm text-gray-300">
                        🏷️ Sub-category: <strong>{submission.subCategory}</strong>
                      </p>
                    )}
                    <p className="text-xs text-gray-400">
                      ⏰ {new Date(submission.timestamp).toLocaleString()}
                    </p>
                  </div>
                  <span className="px-3 py-1 bg-yellow-500 text-yellow-900 rounded-full text-sm font-bold">
                    ⏳ Pending
                  </span>
                </div>
                
                <div className="space-y-2 mb-4">
                  {submission.results.map((result, index) => (
                    <div key={index} className="flex justify-between items-center py-2 px-3 liquid-glass rounded">
                      <div className="flex items-center gap-3">
                        <span className="font-bold w-20">
                          {result.position}. 
                          {result.position === 'first' ? '🥇' : 
                           result.position === 'second' ? '🥈' : 
                           result.position === 'third' ? '🥉' : '4️⃣'}
                        </span>
                        <span className="font-semibold">{result.player}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className={`px-2 py-1 rounded text-xs font-bold ${
                          result.house === 'red' ? 'bg-red-500/20 text-red-300' :
                          result.house === 'blue' ? 'bg-blue-500/20 text-blue-300' :
                          result.house === 'green' ? 'bg-green-500/20 text-green-300' :
                          'bg-yellow-500/20 text-yellow-300'
                        }`}>
                          {result.house.toUpperCase()} HOUSE
                        </span>
                        <span className="font-bold text-amber-300">
                          {result.points} pts
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => handleVerification(submission.id, true)}
                    className="flex-1 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 rounded-lg font-bold flex items-center justify-center gap-2"
                  >
                    ✅ Approve & Publish
                  </button>
                  <button
                    onClick={() => handleVerification(submission.id, false)}
                    className="flex-1 py-3 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500 rounded-lg font-bold flex items-center justify-center gap-2"
                  >
                    ❌ Reject
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Activity Logs Tab */}
      {activeTab === 'logs' && (
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {activityLogs.length === 0 ? (
            <div className="text-center py-8 liquid-glass rounded-lg">
              <p className="text-gray-400">No activity logs yet</p>
            </div>
          ) : (
            activityLogs.slice().reverse().map((log, index) => (
              <div key={index} className="liquid-glass p-3 rounded-lg border border-amber-600/10">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold">{log.action.replace(/_/g, ' ')}</p>
                    <p className="text-sm text-gray-400">
                      Admin: {log.admin} • {new Date(log.timestamp).toLocaleString()}
                    </p>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs ${
                    log.action.includes('LOGIN') ? 'bg-blue-500/20 text-blue-300' :
                    log.action.includes('APPROVED') ? 'bg-green-500/20 text-green-300' :
                    log.action.includes('REJECTED') ? 'bg-red-500/20 text-red-300' :
                    'bg-gray-500/20 text-gray-300'
                  }`}>
                    {log.action.split('_')[0]}
                  </span>
                </div>
                {log.data && Object.keys(log.data).length > 0 && (
                  <p className="text-xs text-gray-500 mt-2">
                    {JSON.stringify(log.data)}
                  </p>
                )}
              </div>
            ))
          )}
        </div>
      )}

      <div className="flex justify-between pt-6 border-t border-amber-600/20">
        <button 
          onClick={onClose}
          className="px-6 py-3 rounded-lg bg-gray-600 hover:bg-gray-500 transition-all font-bold"
        >
          ← Back to Home
        </button>
        <button 
          onClick={() => {
            logAction('ADMIN_LOGOUT', { username: admin.username })
            onClose()
          }}
          className="px-6 py-3 rounded-lg bg-amber-600 hover:bg-amber-500 transition-all font-bold"
        >
          🔓 Logout
        </button>
      </div>
    </div>
  )

  return (
    <div>
      {admin.type === 'venue' ? renderVenueAdminPanel() : renderSuperAdminPanel()}
    </div>
  )
}