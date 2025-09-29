import React from 'react'

export default function Navbar({ onOpenAdmin }) {
  return (
    <header className="py-4">
      <div className="max-w-6xl mx-auto px-6">
        {/* Main navbar container with liquid glass effect */}
        <div className="liquid-glass p-4 rounded-2xl">
          <div className="flex items-center justify-between relative">
            
            {/* Left side - Logo section */}
            <div className="flex items-center gap-4">
              {/* Mobile indicator (red box) */}
              <div className="w-12 h-8 bg-gradient-to-r from-red-600 to-red-700 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white text-xs font-bold">M</span>
              </div>
              
              {/* Logo text */}
              <div className="text-white font-semibold text-lg tracking-wide">
                Logo
              </div>
            </div>

            {/* Center - ASHVA title (absolutely positioned) */}
            <div className="absolute left-1/2 transform -translate-x-1/2">
              <h1 className="text-4xl md:text-5xl font-bold text-white tracking-wider valorant-glow">
                ASHVA
              </h1>
            </div>

            {/* Right side - Admin panel button */}
            <div className="flex items-center">
              <button 
                onClick={onOpenAdmin} 
                className="liquid-glass px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-gradient-to-r hover:from-amber-900/20 hover:to-orange-900/20 transition-all duration-300 border border-amber-600/20"
              >
                {/* Settings icon using CSS */}
                <div className="w-5 h-5 relative">
                  <div className="absolute inset-0 border-2 border-amber-400 rounded-full"></div>
                  <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-amber-400 rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
                </div>
                <span className="text-amber-200 font-medium text-sm md:text-base">
                  Admin Panel
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}