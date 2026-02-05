import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function EventResults({ events, server }) {
  const [expandedEvents, setExpandedEvents] = useState([])
  const [latestEvents, setLatestEvents] = useState([])
  const navigate = useNavigate()
  
  const houseColors = {
    red: 'liquid-glass-red',
    blue: 'liquid-glass-blue', 
    green: 'liquid-glass-green',
    yellow: 'liquid-glass-yellow'
  }

  useEffect(() => {
    if (events && events.length > 0) {
      const eventsWithResults = events.filter(event => 
        (event.results && event.results.length > 0) ||
        (event.subCategories && Object.keys(event.subCategories).length > 0)
      ).slice(0, 3)
      setLatestEvents(eventsWithResults)
    }
  }, [events])

  const toggleEvent = (eventId) => {
    setExpandedEvents((prev) => prev.includes(eventId) ? prev.filter(id => id !== eventId) : [...prev, eventId])
  }

  const formatEventTitle = (title) => {
    return title.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
  }

  return (
    <section className="mt-12 px-2">
      <h2 style={{ fontFamily: 'Aton, sans-serif' }} className="text-2xl md:text-3xl font-bold text-white mb-6 md:mb-8 gold-gradient-text text-center">
        LIVE EVENT SCORES
      </h2>
      
      {latestEvents.length === 0 ? (
        <div className="liquid-glass p-8 rounded-xl text-center max-w-2xl mx-auto">
          <p className="text-amber-200/80 font-medium text-lg">
            No events completed yet.
          </p>
          <p className="text-gray-400 text-sm mt-2">
            Scores will automatically appear here after successful completion of events.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {latestEvents.map((event) => {
            const hasSubCategories = event.subCategories && Object.keys(event.subCategories).length > 0
            const results = hasSubCategories 
              ? Object.values(event.subCategories)[0].results 
              : event.results

            return (
              <div key={event.id} className="relative">
                <button onClick={() => toggleEvent(event.id)} className="w-full text-left mb-2 group">
                  <div className="parallelogram-tag liquid-glass px-4 py-2 transition-transform duration-300">
                    <div className="parallelogram-content flex items-center justify-between">
                      <h3 className="event-title text-base font-bold text-white group-hover:text-amber-200 transition-colors truncate w-full">
                        {formatEventTitle(event.title)}
                      </h3>
                      <div className={`dropdown-arrow ml-2 flex-shrink-0 ${expandedEvents.includes(event.id) ? 'rotate-180' : 'rotate-0'}`}>
                        <svg className="w-4 h-4 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                      </div>
                    </div>
                  </div>
                </button>

                <div className={`overflow-hidden transition-all duration-300 ${expandedEvents.includes(event.id) ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="space-y-1 ml-4">
                    {results && results.slice(0, 4).map((result, index) => (
                      <div 
                        key={index} 
                        className={`parallelogram-tag ${houseColors[result.house] || 'liquid-glass'} relative overflow-hidden`}
                        style={{ padding: 0 }}
                      >
                        {/* DARKER SLANT OVERLAY: 
                            This creates the darker shade of the house color for the PTS section 
                            without losing the original house background. 
                        */}
                        <div 
                          className="absolute inset-0 pointer-events-none"
                          style={{
                            background: 'linear-gradient(110deg, transparent 70%, rgba(0,0,0,0.10) 70.5%)',
                            zIndex: 1
                          }}
                        />

                        <div className="parallelogram-content flex items-center justify-between gap-2 px-4 relative" style={{ zIndex: 2 }}>
                           <div className="flex items-center gap-2 flex-1 min-w-0">
                              <span className="text-xs font-bold text-amber-300 w-4 flex-shrink-0">{index + 1}</span>
                              <div className="text-sm text-white font-bold truncate">{result.player}</div>
                           </div>
                           
                           <div 
                             style={{ fontFamily: 'cbf, sans-serif'}} 
                             className="text-amber-300 font-bold text-sm whitespace-nowrap flex-shrink-0 md:pl-6 pl-4"
                           >
                             {result.points} <span className="text-[10px]">PTS</span>
                           </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* FOOTER BUTTONS: Responsive flex-wrap for mobile screens */}
      <div className="mt-8 flex flex-wrap gap-3 justify-center">
        <button 
          onClick={() => navigate('/all-scores')} 
          className="liquid-glass px-4 py-3 rounded-lg hover:bg-white/10 flex-1 min-w-[130px] max-w-[200px] transition-all"
        >
          <span className="text-amber-200 font-medium text-xs md:text-sm whitespace-nowrap">See All Scores</span>
        </button>
        <button 
          onClick={() => navigate('/gallery')}
          className="liquid-glass px-4 py-3 rounded-lg hover:bg-white/10 flex-1 min-w-[130px] max-w-[200px] transition-all"
        >
          <span className="text-amber-200 font-medium text-xs md:text-sm whitespace-nowrap">Gallery</span>
        </button>
        <button 
          onClick={() => navigate('/points-table')} 
          className="liquid-glass px-4 py-3 rounded-lg hover:bg-white/10 flex-1 min-w-[130px] max-w-[200px] transition-all"
        >
          <span className="text-amber-200 font-medium text-xs md:text-sm whitespace-nowrap">Points Table</span>
        </button>
        <button 
          onClick={() => navigate('/rulebook')} 
          className="liquid-glass px-4 py-3 rounded-lg hover:bg-white/10 flex-1 min-w-[130px] max-w-[200px] transition-all"
        >
          <span className="text-amber-200 font-medium text-xs md:text-sm whitespace-nowrap">View Rulebook</span>
        </button>
      </div>
    </section>
  )
}