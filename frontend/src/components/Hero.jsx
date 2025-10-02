import React from 'react'
import logo from '../assets/logo.png'

export default function Hero() {
  return (
    <section className="relative min-h-[70vh] md:min-h-[80vh] overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-4 sm:top-8 left-4 sm:left-8 w-12 h-12 sm:w-16 sm:h-16 border-l-2 border-t-2 border-amber-400/30"></div>
        <div className="absolute top-4 sm:top-8 right-4 sm:right-8 w-12 h-12 sm:w-16 sm:h-16 border-r-2 border-t-2 border-amber-400/30"></div>
        <div className="absolute bottom-4 sm:bottom-8 left-4 sm:left-8 w-12 h-12 sm:w-16 sm:h-16 border-l-2 border-b-2 border-amber-400/30"></div>
        <div className="absolute bottom-4 sm:bottom-8 right-4 sm:right-8 w-12 h-12 sm:w-16 sm:h-16 border-r-2 border-b-2 border-amber-400/30"></div>
        <div className="absolute top-16 sm:top-20 right-16 sm:right-20 w-48 sm:w-64 h-0.5 bg-gradient-to-r from-amber-400/20 to-transparent transform rotate-12"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-16 flex items-center min-h-[70vh] md:min-h-[80vh]">
        <div className="w-full relative">
          {/* Massive ASHVA text with consistent scaling */}
          <div className="relative mb-6 md:mb-8">
            <h1 className="text-[5rem] xs:text-[6rem] sm:text-[8rem] md:text-[12rem] lg:text-[15rem] xl:text-[19rem] font-black leading-none tracking-tighter lunar-gradient-text select-none text-center">
              ASHVA
            </h1>
            
            {/* Logo positioned exactly in center */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="w-16 h-16 xs:w-20 xs:h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 xl:w-48 xl:h-48 liquid-glass rounded-2xl sm:rounded-3xl flex items-center justify-center logo-glow">
                <div className="w-12 h-12 xs:w-14 xs:h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-28 lg:h-28 xl:w-32 xl:h-32 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-2xl">
                  <img 
                    src={logo} 
                    alt="ASHVA Logo" 
                    className="w-8 h-8 xs:w-10 xs:h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 xl:w-24 xl:h-24 object-contain"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Description text with proper spacing */}
          <div className="mb-8 md:mb-10 lg:mb-12">
            <p className="text-sm xs:text-base sm:text-lg md:text-xl text-amber-200/90 font-medium tracking-wide text-center max-w-4xl mx-auto leading-relaxed md:leading-loose px-4">
              Witness the roar of champions at ASHVA – The Annual Sports Meet of College of Engineering Kallooppara! Hosted by the Batch of 2023, this is more than just a sports meet—it's a battlefield of passion, grit, and glory. Are you ready to chase victory and etch your name in history?
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}