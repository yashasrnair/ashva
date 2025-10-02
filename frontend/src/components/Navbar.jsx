import React from 'react'
import logo from '../assets/logo.png'

export default function Navbar({ eventStatus = "LIVE", onOpenAdmin }) {
  return (
    <header className="py-3 md:py-4">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        {/* Main navbar container with liquid glass effect */}
        <div className="liquid-glass p-3 md:p-4 rounded-xl md:rounded-2xl">
          <div className="flex items-center justify-between">
            
            {/* Left side - Logo section */}
            <div className="flex items-center gap-3 md:gap-4 z-10">
              {/* Logo container */}
              <div className="w-10 h-10 md:w-12 md:h-12 liquid-glass rounded-lg md:rounded-xl flex items-center justify-center logo-glow">
                <img 
                  src={logo}
                  alt="ASHVA Logo" 
                  className="w-6 h-6 md:w-8 md:h-8 object-contain"
                />
              </div>
            </div>

            {/* Center - ASHVA title */}
            <div className="absolute left-1/2 transform -translate-x-1/2 z-0">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-wider valorant-glow whitespace-nowrap">
                ASHVA
              </h1>
            </div>

            {/* Right side - Event Status Indicator */}
            <div className="flex items-center gap-2 md:gap-4 z-10">
              {/* Event Status Badge - Hidden on very small screens, compact on mobile */}
              <div className="liquid-glass px-3 py-1.5 md:px-4 md:py-2 rounded-lg md:rounded-xl flex items-center gap-1.5 md:gap-2 border border-amber-600/20">
                <div className={`w-2 h-2 md:w-3 md:h-3 rounded-full animate-pulse ${
                  eventStatus === "LIVE" ? "bg-green-500" : 
                  eventStatus === "PAUSED" ? "bg-yellow-500" : 
                  "bg-red-500"
                }`}></div>
                <span className="text-amber-200 font-medium text-xs md:text-sm lg:text-base hidden sm:block">
                  {eventStatus}
                </span>
                {/* Status dot only for extra small screens */}
                <span className="text-amber-200 font-medium text-xs sm:hidden">
                  {eventStatus === "LIVE" ? "Live" : eventStatus === "PAUSED" ? "Paused" : "Ended"}
                </span>
              </div>

              {/* Admin panel button */}
              <button 
                onClick={onOpenAdmin} 
                className="liquid-glass p-2 md:px-4 md:py-2 rounded-lg md:rounded-xl flex items-center gap-1 md:gap-2 hover:bg-gradient-to-r hover:from-amber-900/20 hover:to-orange-900/20 transition-all duration-300 border border-amber-600/20"
                title="Admin Panel"
              >
                {/* Gear icon */}
                <div className="w-3 h-3 md:w-4 md:h-4 relative">
                  <div className="absolute inset-0 border border-amber-400 rounded-full"></div>
                  <div className="absolute top-1/2 left-1/2 w-1 h-1 bg-amber-400 rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
                </div>
                {/* Text hidden on mobile, visible on tablet+ */}
                <span className="text-amber-200 font-medium text-sm hidden md:block">
                  Admin
                </span>
              </button>
            </div>
          </div>

          {/* Mobile-only secondary status bar for very small screens
          <div className="mt-2 md:hidden liquid-glass px-3 py-2 rounded-lg flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full animate-pulse ${
                eventStatus === "LIVE" ? "bg-green-500" : 
                eventStatus === "PAUSED" ? "bg-yellow-500" : 
                "bg-red-500"
              }`}></div>
              <span className="text-amber-200 text-xs font-medium">Event {eventStatus}</span>
            </div>
            <span className="text-gray-400 text-xs">ASHVA Sports</span>
          </div> */}
        </div>
      </div>
    </header>
  )
}