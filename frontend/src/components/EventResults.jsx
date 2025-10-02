import React, { useState } from 'react'

export default function EventResults({ events }) {
  const [expandedEvents, setExpandedEvents] = useState([])
  const [activeSubCategory, setActiveSubCategory] = useState({})
  
  const houseColors = {
    red: 'liquid-glass-red',
    blue: 'liquid-glass-blue', 
    green: 'liquid-glass-green',
    yellow: 'liquid-glass-yellow'
  }

  const getPositionColor = (index) => {
    const colors = {
      0: 'text-yellow-300',
      1: 'text-gray-300', 
      2: 'text-amber-600',
      3: 'text-blue-300'
    }
    return colors[index] || 'text-gray-400'
  }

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

  // Enhanced dummy data with sub-categories
  const enhancedEvents = [
    {
      "id": 1759024991100,
      "title": "Athletics Championship",
      "desc": "Track and field events",
      "subCategories": {
        "men": {
          "title": "Men's Category",
          "results": [
            { "player": "Arjun Sharma", "house": "red", "points": 500, "t": 1759024991200 },
            { "player": "Rahul Kumar", "house": "green", "points": 300, "t": 1759024991180 },
            { "player": "Vikram Singh", "house": "blue", "points": 200, "t": 1759024991160 },
            { "player": "Amit Patel", "house": "yellow", "points": 100, "t": 1759024991140 }
          ]
        },
        "women": {
          "title": "Women's Category",
          "results": [
            { "player": "Priya Patel", "house": "blue", "points": 450, "t": 1759024991200 },
            { "player": "Sneha Singh", "house": "yellow", "points": 350, "t": 1759024991180 },
            { "player": "Maya Gupta", "house": "red", "points": 250, "t": 1759024991160 },
            { "player": "Anita Roy", "house": "green", "points": 150, "t": 1759024991140 }
          ]
        }
      }
    },
    {
      "id": 1759005121669,
      "title": "Swimming Competition",
      "desc": "Inter-house swimming tournament",
      "subCategories": {
        "men": {
          "title": "Men's Division",
          "results": [
            { "player": "Rohit Mehta", "house": "yellow", "points": 600, "t": 1759005121700 },
            { "player": "Dev Anand", "house": "green", "points": 450, "t": 1759005121680 },
            { "player": "Rajesh Kumar", "house": "red", "points": 300, "t": 1759005121660 },
            { "player": "Suresh Nair", "house": "blue", "points": 200, "t": 1759005121640 }
          ]
        },
        "women": {
          "title": "Women's Division",
          "results": [
            { "player": "Kavya Joshi", "house": "red", "points": 550, "t": 1759005121700 },
            { "player": "Neha Verma", "house": "blue", "points": 400, "t": 1759005121680 },
            { "player": "Pooja Shah", "house": "green", "points": 280, "t": 1759005121660 },
            { "player": "Divya Rao", "house": "yellow", "points": 180, "t": 1759005121640 }
          ]
        }
      }
    },
    {
      "id": 1759030000000,
      "title": "Badminton Tournament",
      "desc": "Inter-house badminton competition",
      "subCategories": {
        "singles": {
          "title": "Singles",
          "results": [
            { "player": "Aarav Sharma", "house": "blue", "points": 480, "t": 1759030000100 },
            { "player": "Ishaan Patel", "house": "red", "points": 420, "t": 1759030000080 },
            { "player": "Vihaan Kumar", "house": "green", "points": 320, "t": 1759030000060 },
            { "player": "Advait Singh", "house": "yellow", "points": 220, "t": 1759030000040 }
          ]
        },
        "doubles": {
          "title": "Doubles",
          "results": [
            { "player": "Team: Arjun & Rahul", "house": "red", "points": 520, "t": 1759030000100 },
            { "player": "Team: Priya & Sneha", "house": "blue", "points": 460, "t": 1759030000080 },
            { "player": "Team: Maya & Anita", "house": "green", "points": 380, "t": 1759030000060 },
            { "player": "Team: Rohit & Kavya", "house": "yellow", "points": 280, "t": 1759030000040 }
          ]
        }
      }
    },
    {
      "id": 1759040000000,
      "title": "Chess Championship",
      "desc": "Inter-house chess tournament",
      "results": [
        { "player": "Siddharth Rao", "house": "green", "points": 700, "t": 1759040000100 },
        { "player": "Aditya Nair", "house": "red", "points": 650, "t": 1759040000080 },
        { "player": "Rohan Mehta", "house": "blue", "points": 580, "t": 1759040000060 },
        { "player": "Karan Patel", "house": "yellow", "points": 520, "t": 1759040000040 }
      ]
    }
  ]

  const eventsWithResults = enhancedEvents?.filter(event => 
    (event.results && event.results.length > 0) || 
    (event.subCategories && Object.keys(event.subCategories).length > 0)
  ) || []

  if (eventsWithResults.length === 0) {
    return (
      <section className="mt-12">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 valorant-glow text-center">
          EVENT RESULTS
        </h2>
        <div className="liquid-glass p-8 rounded-2xl text-center">
          <p className="text-gray-300">No completed events yet</p>
        </div>
      </section>
    )
  }

  return (
    <section className="mt-12">
      {/* Centered Section Title */}
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 md:mb-8 valorant-glow text-center">
        EVENT RESULTS
      </h2>
      
      {/* Responsive Grid - 3 columns on large screens */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
        {eventsWithResults.map((event) => {
          const hasSubCategories = event.subCategories && Object.keys(event.subCategories).length > 0
          const currentSubCategory = activeSubCategory[event.id] || (hasSubCategories ? Object.keys(event.subCategories)[0] : null)
          const currentResults = hasSubCategories 
            ? event.subCategories[currentSubCategory]?.results 
            : event.results

          return (
            <div key={event.id} className="relative">
              {/* Event Header - Clickable Parallelogram */}
              <button
                onClick={() => toggleEvent(event.id)}
                className="w-full text-left mb-4 group"
              >
                <div className="parallelogram-tag liquid-glass px-6 py-4 transition-transform duration-300">
                  <div className="parallelogram-content">
                    <h3 className="event-title text-lg md:text-xl font-bold text-white group-hover:text-amber-200 transition-colors">
                      {event.title || 'Event Name'}
                    </h3>
                    {/* Dropdown Arrow */}
                    <div className={`dropdown-arrow transform transition-transform duration-300 ml-3 ${
                      expandedEvents.includes(event.id) ? 'rotate-180' : 'rotate-0'
                    }`}>
                      <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </button>

              {/* Results Dropdown */}
              <div className={`overflow-hidden transition-all duration-500 ${
                expandedEvents.includes(event.id) ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'
              }`}>
                <div className="space-y-4 ml-6 md:ml-8">
                  {/* Sub-category buttons */}
                  {hasSubCategories && (
                    <div className="flex gap-2 mb-4">
                      {Object.entries(event.subCategories).map(([key, subCategory]) => (
                        <button
                          key={key}
                          onClick={(e) => {
                            e.stopPropagation()
                            handleSubCategoryChange(event.id, key)
                          }}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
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
                  <div className="space-y-2">
                    {currentResults && currentResults.length > 0 ? (
                      currentResults
                        .sort((a, b) => (b.points || 0) - (a.points || 0))
                        .slice(0, 4)
                        .map((result, index) => (
                          <div 
                            key={`${event.id}-${currentSubCategory}-${index}`}
                            className="relative transition-all duration-300"
                            style={{
                              animationDelay: `${index * 100}ms`
                            }}
                          >
                            {/* Parallelogram Container */}
                            <div className={`parallelogram-tag ${houseColors[result.house] || 'liquid-glass'} px-6 py-4`}>
                              <div className="parallelogram-content flex items-start justify-between gap-3 relative z-10 flex-1 min-w-0">
                                {/* Position Badge */}
                                <div className={`w-7 h-7 rounded-full flex items-center justify-center liquid-glass border border-amber-600/20 ${getPositionColor(index)} flex-shrink-0 mt-1`}>
                                  <span className="text-xs font-bold">
                                    {index + 1}
                                  </span>
                                </div>
                                
                                {/* Player Info - Multi-line support */}
                                <div className="player-info-compact flex-1 min-w-0">
                                  <div className="player-name">
                                    {result.player || 'Unknown Player'}
                                  </div>
                                </div>
                                
                                {/* Points Section */}
                                <div className="points-section flex-shrink-0">
                                  <div className="text-amber-300 font-bold text-base md:text-lg">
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
                      <div className="parallelogram-tag liquid-glass px-6 py-4">
                        <div className="parallelogram-content">
                          <p className="text-gray-400 text-center">No results available</p>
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
    </section>
  )
}