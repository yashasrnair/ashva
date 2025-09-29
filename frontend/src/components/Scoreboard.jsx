import React, { useMemo } from 'react'

export default function Scoreboard({ houses }) {
  // House configurations with their colors
  const houseConfig = {
    red: { name: 'RED', color: 'red', glassClass: 'liquid-glass-red' },
    blue: { name: 'BLUE', color: 'blue', glassClass: 'liquid-glass-blue' },
    green: { name: 'GREEN', color: 'green', glassClass: 'liquid-glass-green' },
    yellow: { name: 'YELLOW', color: 'yellow', glassClass: 'liquid-glass-yellow' }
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
        positionText: ['1st', '2nd', '3rd', '4th'][index] || `${index + 1}th`
      }))
  }, [houses])

  const getPositionBadge = (position) => {
    const badges = {
      1: { bg: 'bg-gradient-to-r from-yellow-400 to-amber-500', text: '1st' },
      2: { bg: 'bg-gradient-to-r from-gray-400 to-gray-500', text: '2nd' },
      3: { bg: 'bg-gradient-to-r from-amber-600 to-yellow-700', text: '3rd' },
      4: { bg: 'bg-gradient-to-r from-blue-500 to-purple-600', text: '4th' }
    }
    return badges[position] || { bg: 'bg-gray-600', text: `${position}th` }
  }

  return (
    <section className="mt-8">
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 valorant-glow">
        LIVE SCOREBOARD
      </h2>
      
      {/* Desktop and tablet: 2x2 grid, Mobile: 2x2 grid */}
      <div className="grid grid-cols-2 gap-4 md:gap-6">
        {sortedHouses.map((house) => {
          const badge = getPositionBadge(house.position)
          return (
            <div
              key={house.key}
              className={`${house.glassClass} p-4 md:p-6 rounded-2xl relative overflow-hidden group hover:scale-105 transition-all duration-300`}
            >
              {/* Position badge */}
              <div className="flex items-center justify-between mb-4">
                <div className={`${badge.bg} px-3 py-1 rounded-full flex items-center gap-2`}>
                  <span className="text-white font-bold text-sm">{house.position}</span>
                  <span className="text-white font-semibold text-xs">{badge.text}</span>
                </div>
              </div>

              {/* House name */}
              <div className="mb-3">
                <h3 className="text-lg md:text-xl font-bold text-white tracking-wider">
                  {house.name}
                </h3>
              </div>

              {/* Points - large and prominent */}
              <div className="mb-2">
                <div className="text-3xl md:text-4xl font-black text-white valorant-glow">
                  {house.points.toLocaleString()}
                </div>
                <div className="text-sm text-gray-300 font-medium">
                  TOTAL POINTS
                </div>
              </div>

              {/* Animated background effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className={`absolute inset-0 bg-gradient-to-br ${getHouseGradient(house.color)} opacity-10`}></div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

// Helper function for house-specific gradients
function getHouseGradient(color) {
  const gradients = {
    red: 'from-red-500/20 to-red-700/20',
    blue: 'from-blue-500/20 to-blue-700/20',
    green: 'from-green-500/20 to-green-700/20',
    yellow: 'from-yellow-500/20 to-yellow-700/20'
  }
  return gradients[color] || 'from-gray-500/20 to-gray-700/20'
}