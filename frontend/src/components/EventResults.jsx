import React from 'react'

export default function EventResults({ events }) {
  const houseColors = {
    red: 'liquid-glass-red',
    blue: 'liquid-glass-blue', 
    green: 'liquid-glass-green',
    yellow: 'liquid-glass-yellow'
  }

  const getPositionLabel = (index) => {
    const labels = ['1st prize winner', '2nd prize winner', '3rd prize winner', '4th prize winner']
    return labels[index] || `${index + 1}th prize winner`
  }

  const eventsWithResults = events?.filter(event => event.results && event.results.length > 0) || []

  if (eventsWithResults.length === 0) {
    return (
      <section className="mt-12">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 valorant-glow">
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
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 valorant-glow">
        EVENT RESULTS
      </h2>
      
      <div className="space-y-12">
        {eventsWithResults.map((event) => (
          <div key={event.id} className="relative">
            {/* Event Name - Top parallelogram */}
            <div className="relative mb-6">
              <div className="parallelogram-tag liquid-glass px-8 py-4 max-w-md">
                <h3 className="text-lg md:text-xl font-bold text-white relative z-10">
                  {event.title || 'Event Name'}
                </h3>
              </div>
            </div>

            {/* Stacked winner parallelograms */}
            {/* Change space-y-4 to space-y-2 for tighter gaps */}
              <div className="space-y-2 ml-8">
                {event.results
                  .sort((a, b) => (b.points || 0) - (a.points || 0))
                  .slice(0, 4)
                  .map((result, index) => (
                    <div key={`${event.id}-${index}`} className="relative">
                      <div className={`parallelogram-tag ${houseColors[result.house] || 'liquid-glass'} px-8 py-4 flex items-center justify-between max-w-lg`}>
                        <div className="flex items-center gap-4 relative z-10">
                          <span className="text-gray-200 text-sm font-medium">
                            {getPositionLabel(index)}
                          </span>
                          <span className="text-white font-bold text-base">
                            {result.player || 'Unknown Player'}
                          </span>
                        </div>
                        <span className="text-amber-300 font-bold text-base relative z-10 ml-6">
                          {result.points || 0} points
                        </span>
                      </div>
                    </div>
                  ))}
              </div>
          </div>
        ))}
      </div>
    </section>
  )
}