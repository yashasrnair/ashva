import React, { useMemo } from 'react'

export default function Scoreboard({ houses }) {
  // House configurations with their colors
  const houseConfig = {
    red: { name: 'RED HOUSE', color: 'red', glassClass: 'liquid-glass-red' },
    blue: { name: 'BLUE HOUSE', color: 'blue', glassClass: 'liquid-glass-blue' },
    green: { name: 'GREEN HOUSE', color: 'green', glassClass: 'liquid-glass-green' },
    yellow: { name: 'YELLOW HOUSE', color: 'yellow', glassClass: 'liquid-glass-yellow' }
  }

  // Sort houses by points (highest first) and add position
  const sortedHouses = useMemo(() => {
    return Object.entries(houses)
      .map(([key, points]) => ({
        key,
        points,
        ...houseConfig[key]
      }))
      .sort((a, b) => b.points - a.points)
      .map((house, index) => ({
        ...house,
        position: index + 1,
        positionEmoji: ['🥇', '🥈', '🥉', '4️⃣'][index] || `${index + 1}️⃣`
      }))
  }, [houses])

  return (
    <section className="mt-8 md:mt-12">
      {/* Centered Section Title */}
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-6 md:mb-8 valorant-glow text-center">
        LIVE SCOREBOARD
      </h2>
      
      {/* Responsive Grid */}
      <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
        {sortedHouses.map((house) => (
          <div
            key={house.key}
            className={`${house.glassClass} p-4 sm:p-5 md:p-6 rounded-2xl relative overflow-hidden group transition-all duration-300 min-h-[180px] sm:min-h-[200px] md:min-h-[220px] flex flex-col justify-between`}
            style={{
              background: `linear-gradient(135deg,
                ${getHouseRGBA(house.color, 0.25)} 0%,
                ${getHouseRGBA(house.color, 0.15)} 50%,
                rgba(255, 255, 255, 0.05) 100%)`
            }}
          >
            {/* Position Badge - Top Left with Emoji */}
            <div className="flex justify-start">
              <div className="liquid-glass px-2 py-1 sm:px-2 sm:py-1.2 rounded-lg flex items-center gap-1 sm:gap-2 border border-amber-600/20">
                <span className="text-amber-200 font-bold text-xs sm:text-sm">
                  {house.positionEmoji} #{house.position}
                </span>
              </div>
            </div>

            {/* House Name - Top Center with Custom Font */}
            <div className="text-center -mt-4">
              <h3 className="text-lg sm:text-x4 md:text-4x1 font-bold text-white tracking-wider uppercase league-gothic">
                {house.name.split(' ')[0]}
              </h3>
              <div className="text-xs sm:text-sm text-gray-300 font-medium uppercase tracking-wide league-gothic" >
                HOUSE
              </div>
            </div>

            {/* Points - Center Center with League Gothic Font */}
            <div className="text-center">
              <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white valorant-glow mb-1"style={{ fontFamily: 'Firlest Regular, sans-serif' }}>
                {house.points.toLocaleString()}
              </div>
              <div className="text-xs sm:text-sm text-gray-300 font-medium uppercase tracking-wide">
                Total Points
              </div>
            </div>

            {/* Subtle background glow effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className={`absolute inset-0 bg-gradient-to-br ${getHouseGradient(house.color)} opacity-15`}></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

// Helper function for house-specific gradients with transparency
function getHouseGradient(color) {
  const gradients = {
    red: 'from-red-400/25 to-red-600/25',
    blue: 'from-blue-400/25 to-blue-600/25', 
    green: 'from-green-400/25 to-green-600/25',
    yellow: 'from-yellow-400/25 to-amber-600/25'
  }
  return gradients[color] || 'from-gray-400/25 to-gray-600/25'
}

// Helper function for RGBA colors with transparency
function getHouseRGBA(color, opacity) {
  const colors = {
    red: `rgba(239, 68, 68, ${opacity})`,
    blue: `rgba(59, 130, 246, ${opacity})`,
    green: `rgba(34, 197, 94, ${opacity})`,
    yellow: `rgba(234, 179, 8, ${opacity})`
  }
  return colors[color] || `rgba(156, 163, 175, ${opacity})`
}