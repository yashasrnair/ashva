import React from 'react'
import logo from '../assets/logo.png'

export default function Hero() {
  return (
    <section className="relative min-h-[60vh] md:min-h-[80vh] overflow-hidden flex items-center justify-center">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-4 sm:top-8 left-4 sm:left-8 w-12 h-12 sm:w-16 sm:h-16 border-l-2 border-t-2 border-amber-400/30"></div>
        <div className="absolute top-4 sm:top-8 right-4 sm:right-8 w-12 h-12 sm:w-16 sm:h-16 border-r-2 border-t-2 border-amber-400/30"></div>
        <div className="absolute bottom-4 sm:bottom-8 left-4 sm:left-8 w-12 h-12 sm:w-16 sm:h-16 border-l-2 border-b-2 border-amber-400/30"></div>
        <div className="absolute bottom-4 sm:bottom-8 right-4 sm:right-8 w-12 h-12 sm:w-16 sm:h-16 border-r-2 border-b-2 border-amber-400/30"></div>
      </div>

      <div className="relative z-10 w-full px-4">
        <div className="w-full relative text-center">
          {/* Massive YUGA text */}
          <div className="relative mb-8 flex justify-center items-center">
            <h1 className="text-[6rem] xs:text-[8rem] sm:text-[10rem] md:text-[13rem] lg:text-[16rem] font-black leading-none tracking-tighter lunar-gradient-text select-none text-center relative z-10">
              YUGA
            </h1>
           
            {/* Logo positioned exactly in center - optimized for mobile visibility */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="w-16 h-16 sm:w-24 sm:h-24 md:w-32 md:h-32 liquid-glass rounded-xl sm:rounded-2xl flex items-center justify-center logo-glow hero-logo-container">
                <div className="w-12 h-12 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg sm:rounded-xl flex items-center justify-center shadow-2xl hero-logo-img">
                  <img 
                    src={logo} 
                    alt="YUGA Logo" 
                    className="w-8 h-8 sm:w-14 sm:h-14 md:w-16 md:h-16 object-contain"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Description text */}
          <div className="mb-6 sm:mb-8 max-w-4xl mx-auto">
            <p className="text-sm sm:text-base md:text-lg text-amber-200/90 font-medium tracking-wide text-center leading-relaxed px-4">
              Witness the roar of champions at YUGA – The Annual Sports Meet of College of Engineering Kallooppara! 
              Hosted by the Batch of 2023, this is more than just a sports meet—it's a battlefield of passion, grit, and glory.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}