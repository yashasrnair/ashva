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
                  alt="YUGA Logo" 
                  className="w-6 h-6 md:w-8 md:h-8 object-contain"
                />
              </div>
            </div>

            {/* Center - YUGA title */}
            <div className="absolute left-1/2 transform -translate-x-1/2 z-0">
              <h1 style={{ fontFamily: 'Aton, sans-serif' }} className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white gold-gradient-text tracking-wider whitespace-nowrap">
                YUGA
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
                <span className="text-amber-200 font-medium text-xs md:text-sm lg:text-base">
                  {eventStatus === "LIVE" ? "LIVE" : eventStatus === "PAUSED" ? "PAUSED" : "ENDED"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}