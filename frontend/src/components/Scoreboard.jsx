import React, { useMemo, useState, useEffect } from 'react'

export default function Scoreboard({ houses }) {
  const houseConfig = {
    red: { name: 'RED HOUSE', color: 'red', glassClass: 'liquid-glass-red' },
    blue: { name: 'BLUE HOUSE', color: 'blue', glassClass: 'liquid-glass-blue' },
    green: { name: 'GREEN HOUSE', color: 'green', glassClass: 'liquid-glass-green' },
    yellow: { name: 'YELLOW HOUSE', color: 'yellow', glassClass: 'liquid-glass-yellow' }
  }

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
        position: index + 1
      }))
  }, [houses])

  const [isTiny, setIsTiny] = useState(false)

  useEffect(() => {
    function check() {
      if (typeof window === 'undefined') return
      setIsTiny(window.innerWidth === 320)
    }
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  return (
    <section className="mt-8 md:mt-12 px-2">
      {/* <h2 style={{ fontFamily: 'vfc, sans-serif' }} className="text-3xl md:text-4xl font-bold text-white mb-6 md:mb-8 valorant-glow text-center"></h2> */}
      <h2 style={{ fontFamily: 'vfc, sans-serif' }} className="text-3xl md:text-4xl font-bold text-white mb-6 md:mb-8  text-center">
        LIVE SCOREBOARD
      </h2>
      
      {/* Forced Grid for Mobile (cols-2) to mimic desktop alignment */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 md:gap-6">
        {sortedHouses.map((house) => (
          <div
            key={house.key}
            className={`${house.glassClass} p-3 sm:p-5 md:p-6 rounded-xl relative overflow-hidden group transition-all duration-300 min-h-[120px] sm:min-h-[160px] flex flex-col justify-between`}
            style={{
              background: `linear-gradient(135deg, ${getHouseRGBA(house.color, 0.25)} 0%, ${getHouseRGBA(house.color, 0.15)} 50%, rgba(255, 255, 255, 0.05) 100%)`
            }}
          >
            {/* Header: Position badge (left) and House Name (centered) */}
            <div className="relative">
              <div className="absolute left-3 top-3">
                <div className="liquid-glass px-2 py-1 rounded-lg flex items-center gap-1 border border-amber-600/20">
                  <span className="text-amber-200 font-extrabold text-sm sm:text-base">
                    #{house.position}
                  </span>
                </div>
              </div>

              <div className="absolute inset-x-0 top-3 px-6 text-center">
                <h3
                  className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-wider uppercase league-gothic truncate"
                  style={{ paddingLeft: isTiny ? '15px' : undefined }}
                >
                  {house.name.split(' ')[0]}
                </h3>
              </div>
            </div>

            {/* Points */}
            <div className="text-center">
              <div className="scoreboard-points text-9xl sm:text-8xl lg:text-6xl font-black text-white valorant-glow mb-1 truncate" style={{ fontFamily: 'Firlest Regular, sans-serif', paddingTop: '2rem', marginTop: '2rem' }}>
                {house.points.toLocaleString()}
              </div>
              <div className="text-xs sm:text-sm text-gray-300 font-medium uppercase tracking-wide">
                Total Points
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function getHouseRGBA(color, opacity) {
  const colors = {
    red: `rgba(239, 68, 68, ${opacity})`,
    blue: `rgba(59, 130, 246, ${opacity})`,
    green: `rgba(34, 197, 94, ${opacity})`,
    yellow: `rgba(234, 179, 8, ${opacity})`
  }
  return colors[color] || `rgba(156, 163, 175, ${opacity})`
}