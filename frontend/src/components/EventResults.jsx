import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function EventResults({ events, server }) {
  const [expandedEvents, setExpandedEvents] = useState([])
  const [activeSubCategory, setActiveSubCategory] = useState({})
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
      // Get events with results, sorted by most recent
      const eventsWithResults = events.filter(event => 
        (event.results && event.results.length > 0) || 
        (event.subCategories && Object.keys(event.subCategories).length > 0)
      )
      .sort((a, b) => {
        // Sort by latest timestamp in results
        const getLatestTime = (event) => {
          if (event.subCategories) {
            const times = Object.values(event.subCategories).flatMap(sc => 
              sc.results ? sc.results.map(r => r.t) : []
            )
            return Math.max(...times, 0)
          }
          return event.results ? Math.max(...event.results.map(r => r.t || 0)) : 0
        }
        return getLatestTime(b) - getLatestTime(a)
      })
      .slice(0, 3) // Only show latest 3
      
      setLatestEvents(eventsWithResults)
    }
  }, [events])

  const toggleEvent = (eventId) => {
    setExpandedEvents((prev) =>
      prev.includes(eventId)
        ? prev.filter(id => id !== eventId)
        : [...prev, eventId]
    )
  }

  const handleSubCategoryChange = (eventId, subCategory) => {
    setActiveSubCategory(prev => ({
      ...prev,
      [eventId]: subCategory
    }))
  }

  const handleSeeAllScores = () => {
    navigate('/all-scores')
  }

  const handleSeeRulebook = () => {
    navigate('/rulebook')
  }

  const formatEventTitle = (title) => {
    return title.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
  }

  if (latestEvents.length === 0) {
    return (
      <section className="mt-12">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 valorant-glow text-center">
          LIVE EVENT SCORES
        </h2>
        <div className="liquid-glass p-8 rounded-2xl text-center">
          <p className="text-gray-300 mb-4">Will be auto-updating when events are finished</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleSeeAllScores}
              className="liquid-glass px-6 py-3 rounded-lg hover:bg-white/10 transition-all"
            >
              <span className="text-amber-200 font-medium">See All Event Scores</span>
            </button>
            <button
              onClick={handleSeeRulebook}
              className="liquid-glass px-6 py-3 rounded-lg hover:bg-white/10 transition-all"
            >
              <span className="text-amber-200 font-medium">Visit Rulebooks</span>
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="mt-12">
      {/* Centered Section Title */}
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 md:mb-8 valorant-glow text-center">
        LIVE EVENT SCORES
      </h2>
      
      {/* Responsive Grid - Latest 3 events */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
        {latestEvents.map((event) => {
          const hasSubCategories = event.subCategories && Object.keys(event.subCategories).length > 0
          const currentSubCategory = activeSubCategory[event.id] || (hasSubCategories ? Object.keys(event.subCategories)[0] : null)
          const currentResults = hasSubCategories 
            ? event.subCategories[currentSubCategory]?.results 
            : event.results

          return (
            <div key={event.id} className="relative">
              {/* Event Header - Clickable */}
              <button
                onClick={() => toggleEvent(event.id)}
                className="w-full text-left mb-3 group"
              >
                <div className="parallelogram-tag liquid-glass px-4 py-3 sm:px-6 sm:py-4 transition-transform duration-300">
                  <div className="parallelogram-content flex items-center justify-between">
                    <h3 className="event-title text-base sm:text-lg font-bold text-white group-hover:text-amber-200 transition-colors truncate">
                      {formatEventTitle(event.title)}
                    </h3>
                    {/* Dropdown Arrow */}
                    <div className={`dropdown-arrow transform transition-transform duration-300 ml-2 sm:ml-3 ${
                      expandedEvents.includes(event.id) ? 'rotate-180' : 'rotate-0'
                    }`}>
                      <svg className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </button>

              {/* Results Dropdown */}
              <div className={`overflow-hidden transition-all duration-500 ${
                expandedEvents.includes(event.id) ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
              }`}>
                <div className="space-y-3 sm:space-y-4 ml-4 sm:ml-6 md:ml-8">
                  {/* Sub-category buttons */}
                  {hasSubCategories && (
                    <div className="flex gap-1 sm:gap-2 mb-3 overflow-x-auto pb-2">
                      {Object.entries(event.subCategories).map(([key, subCategory]) => (
                        <button
                          key={key}
                          onClick={(e) => {
                            e.stopPropagation()
                            handleSubCategoryChange(event.id, key)
                          }}
                          className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                            currentSubCategory === key
                              ? 'bg-amber-500 text-white shadow-lg'
                              : 'liquid-glass text-gray-300 hover:text-amber-200'
                          }`}
                        >
                          {subCategory.title}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Results List */}
                  <div className="space-y-1 sm:space-y-2">
                    {currentResults && currentResults.length > 0 ? (
                      currentResults
                        .sort((a, b) => (b.points || 0) - (a.points || 0))
                        .slice(0, 4)
                        .map((result, index) => (
                          <div 
                            key={`${event.id}-${currentSubCategory}-${index}`}
                            className="relative transition-all duration-300"
                          >
                            {/* Parallelogram Container */}
                            <div className={`parallelogram-tag ${houseColors[result.house] || 'liquid-glass'} px-4 py-3 sm:px-6 sm:py-4`}>
                              <div className="parallelogram-content flex items-center justify-between gap-2 sm:gap-3 relative z-10 flex-1 min-w-0">
                                {/* Position Badge */}
                                <div className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center liquid-glass border border-amber-600/20 flex-shrink-0 ${
                                  index === 0 ? 'text-yellow-300' :
                                  index === 1 ? 'text-gray-300' :
                                  index === 2 ? 'text-amber-600' : 'text-blue-300'
                                }`}>
                                  <span className="text-xs font-bold">
                                    {index + 1}
                                  </span>
                                </div>
                                
                                {/* Player Info */}
                                <div className="player-info-compact flex-1 min-w-0">
                                  <div className="player-name text-sm sm:text-base">
                                    {result.player || 'Unknown Player'}
                                  </div>
                                </div>
                                
                                {/* Points Section */}
                                <div className="points-section flex-shrink-0">
                                  <div className="text-amber-300 font-bold text-sm sm:text-base md:text-lg">
                                    {result.points || 0}
                                  </div>
                                  <div className="text-amber-200/70 text-xs uppercase tracking-wide">
                                    PTS
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))
                    ) : (
                      <div className="parallelogram-tag liquid-glass px-4 py-3 sm:px-6 sm:py-4">
                        <div className="parallelogram-content">
                          <p className="text-gray-400 text-sm text-center">No results available</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Action Buttons */}
      <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={handleSeeAllScores}
          className="liquid-glass px-6 py-3 rounded-lg hover:bg-white/10 transition-all"
        >
          <span className="text-amber-200 font-medium">See All Event Scores</span>
        </button>
        <button
          onClick={handleSeeRulebook}
          className="liquid-glass px-6 py-3 rounded-lg hover:bg-white/10 transition-all"
        >
          <span className="text-amber-200 font-medium">Visit Rulebooks</span>
        </button>
      </div>
    </section>
  )
}