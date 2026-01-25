import React from 'react'
import logo from '../assets/logo.png'

export default function Hero() {
  return (
    <section className="relative min-h-[60vh] md:min-h-[80vh] overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-4 sm:top-8 left-4 sm:left-8 w-12 h-12 sm:w-16 sm:h-16 border-l-2 border-t-2 border-amber-400/30"></div>
        <div className="absolute top-4 sm:top-8 right-4 sm:right-8 w-12 h-12 sm:w-16 sm:h-16 border-r-2 border-t-2 border-amber-400/30"></div>
        <div className="absolute bottom-4 sm:bottom-8 left-4 sm:left-8 w-12 h-12 sm:w-16 sm:h-16 border-l-2 border-b-2 border-amber-400/30"></div>
        <div className="absolute bottom-4 sm:bottom-8 right-4 sm:right-8 w-12 h-12 sm:w-16 sm:h-16 border-r-2 border-b-2 border-amber-400/30"></div>
        <div className="absolute top-16 sm:top-20 right-16 sm:right-20 w-48 sm:w-64 h-0.5 bg-gradient-to-r from-amber-400/20 to-transparent transform rotate-12"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-16 flex items-center min-h-[60vh] md:min-h-[80vh]">
        <div className="w-full relative">
          {/* Massive YUGA text with consistent scaling */}
          <div className="relative mb-4 sm:mb-6 md:mb-8">
            <h1 className="text-[3.5rem] xs:text-[4rem] sm:text-[6rem] md:text-[10rem] lg:text-[13rem] xl:text-[16rem] font-black leading-none tracking-tighter lunar-gradient-text select-none text-center">
              YUGA
            </h1>
            
            {/* Logo positioned exactly in center */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="w-12 h-12 xs:w-14 xs:h-14 sm:w-20 sm:h-20 md:w-28 md:h-28 lg:w-36 lg:h-36 liquid-glass rounded-xl sm:rounded-2xl flex items-center justify-center logo-glow">
                <div className="w-8 h-8 xs:w-10 xs:h-10 sm:w-14 sm:h-14 md:w-20 md:h-20 lg:w-24 lg:h-24 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg sm:rounded-xl flex items-center justify-center shadow-2xl">
                  <img 
                    src={logo} 
                    alt="YUGA Logo" 
                    className="w-6 h-6 xs:w-8 xs:h-8 sm:w-10 sm:h-10 md:w-14 md:h-14 object-contain"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Description text with proper spacing */}
          <div className="mb-6 sm:mb-8 md:mb-10">
            <p className="text-xs xs:text-sm sm:text-base md:text-lg text-amber-200/90 font-medium tracking-wide text-center max-w-4xl mx-auto leading-relaxed px-4">
              Witness the roar of champions at YUGA – The Annual Sports Meet of College of Engineering Kallooppara! Hosted by the Batch of 2023, this is more than just a sports meet—it's a battlefield of passion, grit, and glory. Are you ready to chase victory and etch your name in history?
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}