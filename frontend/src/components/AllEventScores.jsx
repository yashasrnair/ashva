import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AllEventScores({ server }) {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [expandedEvents, setExpandedEvents] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    try {
      const res = await fetch(server + '/state')
      if (res.ok) {
        const data = await res.json()
        // Filter only events that have results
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
      prev.includes(eventId)
        ? prev.filter(id => id !== eventId)
        : [...prev, eventId]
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

  const handleBack = () => {
    navigate('/')
  }

  return (
    <div className="min-h-screen text-white mobile-optimized">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Header with Back Button */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={handleBack}
            className="liquid-glass px-4 py-2 rounded-lg hover:bg-white/10 transition-all flex items-center gap-2"
          >
            <span className="text-amber-200 text-sm">← Back to Home</span>
          </button>
          <div className="text-center flex-1">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold lunar-gradient-text mb-4">
              All Event Scores
            </h1>
            <p className="text-gray-300 text-sm sm:text-lg">
              Complete results from all completed events
            </p>
          </div>
          <div className="w-16 sm:w-24"></div> {/* Spacer for balance */}
        </div>

        {loading ? (
          <div className="liquid-glass p-8 rounded-2xl text-center">
            <p className="text-gray-300">Loading events...</p>
          </div>
        ) : events.length === 0 ? (
          <div className="liquid-glass p-8 rounded-2xl text-center">
            <p className="text-gray-300">No completed events yet</p>
            <p className="text-sm text-gray-500 mt-2">
              Event scores will appear here once approved by admin
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {events.map((event) => {
              const hasSubCategories = event.subCategories && Object.keys(event.subCategories).length > 0
              
              return (
                <div key={event.id} className="liquid-glass rounded-2xl p-4 sm:p-6">
                  {/* Event Header */}
                  <button
                    onClick={() => toggleEvent(event.id)}
                    className="w-full text-left mb-4 group"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white group-hover:text-amber-200 transition-colors">
                          {formatEventTitle(event.title)}
                        </h3>
                        {event.desc && (
                          <p className="text-gray-400 text-sm mt-1">{event.desc}</p>
                        )}
                      </div>
                      <div className={`transform transition-transform duration-300 ${
                        expandedEvents.includes(event.id) ? 'rotate-180' : 'rotate-0'
                      }`}>
                        <svg className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </button>

                  {/* Results Dropdown */}
                  <div className={`overflow-hidden transition-all duration-500 ${
                    expandedEvents.includes(event.id) ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                    {hasSubCategories ? (
                      // Events with subcategories
                      <div className="space-y-6">
                        {Object.entries(event.subCategories).map(([key, subCategory]) => (
                          <div key={key} className="ml-2 sm:ml-4">
                            <h4 className="text-base sm:text-lg font-bold text-amber-300 mb-3">
                              {subCategory.title}
                            </h4>
                            <div className="space-y-2">
                              {subCategory.results && subCategory.results.length > 0 ? (
                                subCategory.results
                                  .sort((a, b) => (b.points || 0) - (a.points || 0))
                                  .map((result, index) => (
                                    <div 
                                      key={index}
                                      className={`parallelogram-tag ${houseColors[result.house] || 'liquid-glass'} px-4 py-3 sm:px-6 sm:py-4`}
                                    >
                                      <div className="parallelogram-content flex items-center justify-between">
                                        <div className="flex items-center gap-3 sm:gap-4">
                                          <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center liquid-glass border border-amber-600/20">
                                            <span className="text-sm font-bold">
                                              {index + 1}
                                            </span>
                                          </div>
                                          <div>
                                            <div className="font-bold text-white text-sm sm:text-base">
                                              {result.player}
                                            </div>
                                            <div className="text-xs text-gray-300">
                                              {result.house.toUpperCase()} HOUSE
                                            </div>
                                          </div>
                                        </div>
                                        <div className="text-right">
                                          <div className="text-amber-300 font-bold text-base sm:text-lg">
                                            {result.points}
                                          </div>
                                          <div className="text-amber-200/70 text-xs">
                                            POINTS
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  ))
                              ) : (
                                <div className="text-gray-400 text-center py-4">
                                  No results available for this category
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      // Events without subcategories
                      <div className="space-y-2">
                        {event.results && event.results.length > 0 ? (
                          event.results
                            .sort((a, b) => (b.points || 0) - (a.points || 0))
                            .map((result, index) => (
                              <div 
                                key={index}
                                className={`parallelogram-tag ${houseColors[result.house] || 'liquid-glass'} px-4 py-3 sm:px-6 sm:py-4`}
                              >
                                <div className="parallelogram-content flex items-center justify-between">
                                  <div className="flex items-center gap-3 sm:gap-4">
                                    <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center liquid-glass border border-amber-600/20">
                                      <span className="text-sm font-bold">
                                        {index + 1}
                                      </span>
                                    </div>
                                    <div>
                                      <div className="font-bold text-white text-sm sm:text-base">
                                        {result.player}
                                      </div>
                                      <div className="text-xs text-gray-300">
                                        {result.house.toUpperCase()} HOUSE
                                      </div>
                                    </div>
                                  </div>
                                  <div className="text-right">
                                    <div className="text-amber-300 font-bold text-base sm:text-lg">
                                      {result.points}
                                    </div>
                                    <div className="text-amber-200/70 text-xs">
                                      POINTS
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))
                        ) : (
                          <div className="text-gray-400 text-center py-4">
                            No results available
                          </div>
                        )}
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