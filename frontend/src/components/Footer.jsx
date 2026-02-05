import React from 'react'
import logo from '../assets/logo.png'
import { useNavigate, useLocation } from 'react-router-dom'

export default function Footer() {
  const navigate = useNavigate()
  const location = useLocation()

  const handleNavigation = (section) => {
    if (section === 'rulebook') {
      navigate('/rulebook')
    } else {
      if (location.pathname === '/rulebook') {
        // If we're on rulebook page, navigate to home page with hash
        navigate(`/#${section}`)
      } else {
        // If we're already on home page, scroll to section
        const element = document.getElementById(section)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      }
    }
  }

  return (
    <footer className="mt-12 md:mt-16 border-t border-white/10">
      <div className="liquid-glass mx-2 md:mx-4 mt-6 md:mt-8 mb-4 rounded-xl md:rounded-2xl p-4 md:p-6 lg:p-8">
        <div className="max-w-6xl mx-auto">
          {/* Main footer content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-6 md:mb-8">
            {/* YUGA Info */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-3 md:mb-4">
                <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl md:rounded-2xl flex items-center justify-center">
                  <img 
                    src={logo} 
                    alt="YUGA Logo" 
                    className="w-4 h-4 md:w-5 md:h-5 object-contain"
                  />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-white">YUGA</h3>
              </div>
              <p className="text-gray-300 text-xs md:text-sm leading-relaxed mb-3 md:mb-4">
                Witness the roar of champions at YUGA – The Annual Sports Meet of College of Engineering Kallooppara! Hosted by the Batch of 2023, this is more than just a sports meet—it's a battlefield of passion, grit, and glory. Are you ready to chase victory and etch your name in history?
              </p>
              <div className="text-amber-300 text-xs md:text-sm font-medium">
                🏆 Sports • 🎯 Competition • 💫 Excellence
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-base md:text-lg font-bold text-white mb-3 md:mb-4">Quick Access</h4>
              <div className="grid grid-cols-2 gap-2 md:gap-3">
                <button 
                  onClick={() => handleNavigation('scoreboard')}
                  className="liquid-glass px-3 py-2 rounded-lg cursor-pointer hover:bg-white/10 transition-all"
                >
                  <span className="text-amber-200 text-xs md:text-sm font-medium">📊 Scores</span>
                </button>
                <button 
                  onClick={() => handleNavigation('events')}
                  className="liquid-glass px-3 py-2 rounded-lg cursor-pointer hover:bg-white/10 transition-all"
                >
                  <span className="text-amber-200 text-xs md:text-sm font-medium">🏅 Events</span>
                </button>
                <button 
                  onClick={() => handleNavigation('contact')}
                  className="liquid-glass px-3 py-2 rounded-lg cursor-pointer hover:bg-white/10 transition-all"
                >
                  <span className="text-amber-200 text-xs md:text-sm font-medium">📞 Contact</span>
                </button>
                <button 
                  onClick={() => handleNavigation('rulebook')}
                  className="liquid-glass px-3 py-2 rounded-lg cursor-pointer hover:bg-white/10 transition-all"
                >
                  <span className="text-amber-200 text-xs md:text-sm font-medium">📖 Rule Book</span>
                </button>
              </div>
            </div>

            {/* Event Info */}
            <div>
              <h4 className="text-base md:text-lg font-bold text-white mb-3 md:mb-4">Event Details</h4>
              <div className="space-y-2 text-xs md:text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-amber-400">📅</span>
                  <span className="text-gray-300">5&6 February 2026 Season</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-amber-400">🏫</span>
                  <span className="text-gray-300">College Of Engineering Kallooppara</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-amber-400">🔴</span>
                  <span className="text-green-400 font-medium">LIVE</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-amber-400">🏆</span>
                  <span className="text-gray-300">4 Houses</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/10 pt-4 md:pt-6 flex flex-col md:flex-row justify-between items-center gap-3 md:gap-4">
            <div className="text-gray-400 text-xs md:text-sm text-center md:text-left">
              © 2026 YUGA All Rights Recived. 
              <span className="hidden md:inline"> | </span>
              <br className="md:hidden" />
              Designed & Developed by{' '}
              <a 
                href="https://www.github.com/yashasrnair" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-amber-300 hover:text-amber-200 transition-colors inline-flex items-center gap-1"
              >
                Yashas R Nair
                <svg className="w-3 h-3 md:w-4 md:h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
            </div>
            
            <div className="flex items-center gap-2 md:gap-3 text-xs">
              <div className="liquid-glass px-2 py-1 md:px-3 md:py-1 rounded-full">
                <span className="text-green-400 text-xs">🟢 Live</span>
              </div>
              <div className="liquid-glass px-2 py-1 md:px-3 md:py-1 rounded-full">
                <span className="text-blue-400 text-xs">⚡ Real-time</span>
              </div>
              <a
                href="https://instagram.com/yuga2k26"
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass px-2 py-1 md:px-3 md:py-1 rounded-full inline-flex items-center gap-2 text-amber-300 hover:text-amber-200 transition-colors"
              >
                <span className="text-amber-300 text-xs">📸 Follow @yuga2k26</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}