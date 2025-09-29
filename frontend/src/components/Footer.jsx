import React from 'react'

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10">
      <div className="liquid-glass mx-4 mt-8 mb-4 rounded-2xl p-8">
        <div className="max-w-6xl mx-auto">
          {/* Main footer content */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* ASHVA Info */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">A</span>
                </div>
                <h3 className="text-xl font-bold text-white">ASHVA</h3>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                The ultimate college sports festival featuring inter-house competitions, 
                live scoring, and real-time updates. Built with liquid-glass design aesthetics 
                and Valorant-inspired styling.
              </p>
              <div className="text-amber-300 text-sm font-medium">
                🏆 Sports • 🎯 Competition • 💫 Excellence
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-bold text-white mb-4">Quick Access</h4>
              <div className="space-y-3">
                <div className="liquid-glass px-4 py-2 rounded-xl cursor-pointer hover:bg-white/10 transition-all">
                  <span className="text-amber-200 text-sm font-medium">📊 Live Scoreboard</span>
                </div>
                <div className="liquid-glass px-4 py-2 rounded-xl cursor-pointer hover:bg-white/10 transition-all">
                  <span className="text-amber-200 text-sm font-medium">🏅 Event Results</span>
                </div>
                <div className="liquid-glass px-4 py-2 rounded-xl cursor-pointer hover:bg-white/10 transition-all">
                  <span className="text-amber-200 text-sm font-medium">📞 Contact Support</span>
                </div>
                <div className="liquid-glass px-4 py-2 rounded-xl cursor-pointer hover:bg-white/10 transition-all">
                  <span className="text-amber-200 text-sm font-medium">⚙️ Admin Panel</span>
                </div>
              </div>
            </div>

            {/* Event Info */}
            <div>
              <h4 className="text-lg font-bold text-white mb-4">Event Details</h4>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-amber-400">📅</span>
                  <span className="text-gray-300">VCT 2024 Season</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-amber-400">🏫</span>
                  <span className="text-gray-300">College Sports Festival</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-amber-400">🔴</span>
                  <span className="text-green-400 font-medium">LIVE NOW</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-amber-400">🏆</span>
                  <span className="text-gray-300">4 Houses Competing</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-sm text-center md:text-left">
              © 2024 ASHVA Sports Festival. All rights reserved.
              <br className="md:hidden" />
              <span className="hidden md:inline"> | </span>
              Designed with Liquid-Glass vibes & Valorant aesthetics
            </div>
            
            <div className="flex items-center gap-4 text-xs">
              <div className="liquid-glass px-3 py-1 rounded-full">
                <span className="text-amber-300">🎨 Design</span>
              </div>
              <div className="liquid-glass px-3 py-1 rounded-full">
                <span className="text-green-400">🟢 Online</span>
              </div>
              <div className="liquid-glass px-3 py-1 rounded-full">
                <span className="text-blue-400">⚡ Real-time</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}