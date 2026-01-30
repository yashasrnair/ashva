import React from 'react'
import { useNavigate } from 'react-router-dom'

const gamesData = [
  { item: "CHESS (BOYS)", first: 10, second: 5, third: 3 },
  { item: "CHESS (GIRLS)", first: 10, second: 5, third: 3 },
  { item: "CARROMS", first: 10, second: 5, third: 3 },
  { item: "RUBICK'S CUBE", first: 10, second: 5, third: 3 },
  { item: "BADMINTON SINGLES (BOYS)", first: 10, second: 5, third: 3 },
  { item: "BADMINTON SINGLES (GIRLS)", first: 10, second: 5, third: 3 },
  { item: "BADMINTON DOUBLES (BOYS)", first: 15, second: 7, third: 4 },
  { item: "BADMINTON DOUBLES (GIRLS)", first: 15, second: 7, third: 4 },
  { item: "VOLLEYBALL (BOYS)", first: 20, second: 10, third: 6 },
  { item: "5'S FOOTBALL", first: 15, second: 7, third: 4 },
  { item: "THROWBALL (GIRLS)", first: 20, second: 10, third: 6 },
  { item: "CRICKET", first: 30, second: 15, third: 9 },
  { item: "FOOTBALL", first: 30, second: 15, third: 9 },
  { item: "ARM WRESTLING(BOYS) ABOVE 70KG", first: 10, second: 5, third: 3 },
  { item: "ARM WRESTLING(BOYS) BELOW 70KG", first: 10, second: 5, third: 3 },
  { item: "ARM WRESTLING(GIRLS) ABOVE 55KG", first: 10, second: 5, third: 3 },
  { item: "ARM WRESTLING(GIRLS) BELOW 55KG", first: 10, second: 5, third: 3 }
]

const athleticsData = [
  { item: "100-METER RACE (BOYS)", first: 5, second: 3, third: 1 },
  { item: "100-METER RACE (GIRLS)", first: 5, second: 3, third: 1 },
  { item: "200-METER RACE (BOYS)", first: 5, second: 3, third: 1 },
  { item: "200-METER RACE (GIRLS)", first: 5, second: 3, third: 1 },
  { item: "400-METER RACE (BOYS)", first: 5, second: 3, third: 1 },
  { item: "400-METER RACE (GIRLS)", first: 5, second: 3, third: 1 },
  { item: "800-METER RACE (BOYS)", first: 5, second: 3, third: 1 },
  { item: "800-METER RACE (GIRLS)", first: 5, second: 3, third: 1 },
  { item: "1500-METER RACE (BOYS)", first: 5, second: 3, third: 1 },
  { item: "TRIPLE JUMP (BOYS)", first: 5, second: 3, third: 1 },
  { item: "LONG JUMP (BOYS)", first: 5, second: 3, third: 1 },
  { item: "LONG JUMP (GIRLS)", first: 5, second: 3, third: 1 },
  { item: "SHOT PUT (BOYS)", first: 5, second: 3, third: 1 },
  { item: "SHOT PUT (GIRLS)", first: 5, second: 3, third: 1 },
  { item: "DISCUSS THROW (BOYS)", first: 5, second: 3, third: 1 },
  { item: "DISCUSS THROW (GIRLS)", first: 5, second: 3, third: 1 },
  { item: "JAVELIN THROW (BOYS)", first: 5, second: 3, third: 1 },
  { item: "JAVELIN THROW (GIRLS)", first: 5, second: 3, third: 1 },
  { item: "4 X 100-METER RELAY (BOYS)", first: 10, second: 5, third: 3 },
  { item: "4 X 100-METER RELAY (GIRLS)", first: 10, second: 5, third: 3 },
  { item: "4 X 100-METER RELAY (MIXED)", first: 10, second: 5, third: 3 }
]

function ResponsiveTable({ data }) {
  return (
    <div>
      <div className="hidden md:block overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-700">
          <thead>
            <tr className="text-left text-sm text-amber-200">
              <th className="px-4 py-2">ITEM</th>
              <th className="px-4 py-2">FIRST</th>
              <th className="px-4 py-2">SECOND</th>
              <th className="px-4 py-2">THIRD</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {data.map((row, idx) => (
              <tr key={idx} className="text-sm text-gray-300">
                <td className="px-4 py-3">{row.item}</td>
                <td className="px-4 py-3 font-bold text-amber-300">{row.first}</td>
                <td className="px-4 py-3 font-bold text-amber-300">{row.second}</td>
                <td className="px-4 py-3 font-bold text-amber-300">{row.third}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="md:hidden space-y-3">
        {data.map((row, idx) => (
          <div key={idx} className="liquid-glass rounded-lg p-3">
            <div className="flex justify-between items-center mb-2">
              <div className="text-sm font-semibold text-white truncate">{row.item}</div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-xs text-amber-200">
              <div className="bg-white/5 rounded py-2">First<br/><span className="font-bold text-amber-300">{row.first}</span></div>
              <div className="bg-white/5 rounded py-2">Second<br/><span className="font-bold text-amber-300">{row.second}</span></div>
              <div className="bg-white/5 rounded py-2">Third<br/><span className="font-bold text-amber-300">{row.third}</span></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function PointsTable() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen text-white text-sm sm:text-base mobile-optimized">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 style={{ fontFamily: 'Aton, sans-serif', fontSize: '3rem'}} className="text-2xl sm:text-5xl font-bold gold-gradient-text mb-2 whitespace-nowrap overflow-hidden text-overflow-ellipsis">Points Table</h1>
          <p className="text-gray-300 text-xs sm:text-sm whitespace-nowrap overflow-hidden text-overflow-ellipsis">Points allocation for Games & Athletics</p>
        </div>

        <div className="liquid-glass rounded-xl p-4 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white">Points Table - Games</h2>
            <button onClick={() => navigate('/rulebook')} className="liquid-glass px-3 py-1 rounded text-amber-200 text-sm">View Rulebook</button>
          </div>
          <ResponsiveTable data={gamesData} />
        </div>

        <div className="liquid-glass rounded-xl p-4 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white">Points Table - Athletics</h2>
            <button onClick={() => navigate('/all-scores')} className="liquid-glass px-3 py-1 rounded text-amber-200 text-sm">See Scores</button>
          </div>
          <ResponsiveTable data={athleticsData} />
        </div>

      </div>
    </div>
  )
}
