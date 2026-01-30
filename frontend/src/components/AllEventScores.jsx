import React, { useState, useEffect } from 'react'

export default function AllEventScores({ server }) {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [expandedEvents, setExpandedEvents] = useState([])

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    try {
      const res = await fetch(server + '/state')
      if (res.ok) {
        const data = await res.json()
        const eventsWithResults = data.events.filter(event => 
          (event.results && event.results.length > 0) || 
          (event.subCategories && Object.keys(event.subCategories).length > 0)
        )
        setEvents(eventsWithResults)
      }
    } catch (error) {
      console.error('Error fetching events:', error)
    } finally {
      setLoading(false)
    }
  }

  const toggleEvent = (eventId) => {
    setExpandedEvents(prev =>
      prev.includes(eventId) ? prev.filter(id => id !== eventId) : [...prev, eventId]
    )
  }

  const houseColors = {
    red: 'liquid-glass-red',
    blue: 'liquid-glass-blue', 
    green: 'liquid-glass-green',
    yellow: 'liquid-glass-yellow'
  }

  const formatEventTitle = (title) => {
    return title.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
  }

  return (
    <div className="min-h-screen text-white mobile-optimized">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Header - No Back Button, Centered, Single Line */}
        <div className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold gold-gradient-text mb-2 page-title-mobile whitespace-nowrap">
            All Event Scores
          </h1>
          <p className="text-gray-300 text-sm sm:text-lg whitespace-nowrap overflow-hidden text-overflow-ellipsis">
            Complete results from all completed events
          </p>
        </div>

        {loading ? (
          <div className="liquid-glass p-8 rounded-2xl text-center">
            <p className="text-gray-300">Loading events...</p>
          </div>
        ) : events.length === 0 ? (
          <div className="liquid-glass p-8 rounded-2xl text-center">
            <p className="text-gray-300">No completed events yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {events.map((event) => {
              const hasSubCategories = event.subCategories && Object.keys(event.subCategories).length > 0
              return (
                <div key={event.id} className="liquid-glass rounded-xl p-4">
                  <button onClick={() => toggleEvent(event.id)} className="w-full text-left mb-2 group">
                    <div className="flex items-center justify-between">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-amber-200 transition-colors truncate">
                          {formatEventTitle(event.title)}
                        </h3>
                      </div>
                      <div className={`transform transition-transform duration-300 ml-2 ${expandedEvents.includes(event.id) ? 'rotate-180' : 'rotate-0'}`}>
                        <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </button>

                  <div className={`overflow-hidden transition-all duration-500 ${expandedEvents.includes(event.id) ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
                    {hasSubCategories ? (
                      <div className="space-y-4 mt-4">
                        {Object.entries(event.subCategories).map(([key, subCategory]) => (
                          <div key={key} className="pl-2">
                            <h4 className="text-sm sm:text-lg font-bold text-amber-300 mb-2 truncate">{subCategory.title}</h4>
                            <div className="space-y-2">
                              {subCategory.results && subCategory.results.sort((a, b) => (b.points || 0) - (a.points || 0)).map((result, index) => (
                                <ResultRow key={index} result={result} index={index} houseColors={houseColors} />
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="space-y-2 mt-2">
                        {event.results && event.results.sort((a, b) => (b.points || 0) - (a.points || 0)).map((result, index) => (
                          <ResultRow key={index} result={result} index={index} houseColors={houseColors} />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

function ResultRow({ result, index, houseColors }) {
  return (
    <div className={`parallelogram-tag ${houseColors[result.house] || 'liquid-glass'} relative overflow-hidden`} style={{ padding: 0 }}>
      {/* DARKER SLANT OVERLAY: creates the angled darker section for the PTS area */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(110deg, transparent 70%, rgba(0,0,0,0.10) 70.5%)',
          zIndex: 1
        }}
      />

      <div className="parallelogram-content flex items-center justify-between gap-3 px-4 py-2" style={{ zIndex: 2 }}>
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-6 h-6 rounded-full flex items-center justify-center liquid-glass border border-amber-600/20 flex-shrink-0">
            <span className="text-xs font-bold">{index + 1}</span>
          </div>
          <div className="min-w-0">
            <div className="font-bold text-white text-sm truncate w-[120px] sm:w-auto single-line-text">{result.player}</div>
            <div className="text-[10px] text-gray-300">{result.house.toUpperCase()}</div>
          </div>
        </div>

        <div style={{paddingRight: "20px"}}className="text-right flex items-baseline gap-1">
          <div style={{ fontFamily: 'cbf, sans-serif'}} className="text-amber-300 font-bold text-base">{result.points}</div>
          <div style={{ fontFamily: 'cbf, sans-serif'}} className="text-amber-200/70 text-[15px]">PTS</div>
        </div>
      </div>
    </div>
  )
}