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
            {/* Commented out original massive YUGA heading per request */}
            {/* <h1 className="text-[6rem] xs:text-[8rem] sm:text-[10rem] md:text-[13rem] lg:text-[16rem] font-black leading-none tracking-tighter lunar-gradient-text select-none text-center relative z-10">
              YUGA
            </h1> */}

            {/* Centered area: original glass wrapper and golden box are preserved as comments below */}
            <div className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none sm:pointer-events-auto">
              {/* Original glass background wrapper (commented to preserve) */}
              {/* <div className="w-16 h-16 sm:w-24 sm:h-24 md:w-32 md:h-32 liquid-glass rounded-xl sm:rounded-2xl flex items-center justify-center logo-glow hero-logo-container"> */}

              {/* Original replacement golden box (commented out per request to remove golden box) */}
              {/* <div className="w-20 h-20 xs:w-22 xs:h-22 sm:w-28 sm:h-28 md:w-40 md:h-40 rounded-xl sm:rounded-2xl flex items-center justify-center bg-gradient-to-br from-amber-400 to-orange-500 shadow-2xl logo-replacement">
                    <img 
                      src={logo} 
                      alt="YUGA Logo" 
                      className="w-16 h-16 xs:w-18 xs:h-18 sm:w-24 sm:h-24 md:w-32 md:h-32 object-contain"
                    />
                  </div> */}

              {/* New: large logo that fills central area on mobile & desktop (no golden box/glass) */}
              <div className="flex items-center justify-center">
                <div className="w-65 h-65 sm:w-85 sm:h-85 md:w-109 md:h-109 lg:w-125 lg:h-125  overflow-hidden flex items-center justify-center bg-transparent">
                  <img src={logo} alt="YUGA Logo" className="w-45 h-45 sm:w-56 sm:h-56 md:w-80 md:h-80 lg:w-98 lg:h-98 object-contain" />
                </div>
              </div>

              {/* Moved description into this center area (original description block will be commented out below) */}
              <div className="mt-6 max-w-3xl px-4 text-center pointer-events-auto">
                <p className="text-sm sm:text-base md:text-lg text-amber-200/90 font-medium tracking-wide leading-relaxed">
                  Witness the roar of champions at YUGA – The Annual Sports Meet of College of Engineering Kallooppara! Hosted by the Batch of 2023, this is more than just a sports meet—it's a battlefield of passion, grit, and glory.
                </p>
              </div>

              {/* </div> */}
            </div>
          </div>

          {/* Description text
          <div className="mb-6 sm:mb-8 max-w-4xl mx-auto">
            <p className="text-sm sm:text-base md:text-lg text-amber-200/90 font-medium tracking-wide text-center leading-relaxed px-4">
              Witness the roar of champions at YUGA – The Annual Sports Meet of College of Engineering Kallooppara! 
              Hosted by the Batch of 2023, this is more than just a sports meet—it's a battlefield of passion, grit, and glory.
            </p>
          </div> */}
        </div>
      </div>
    </section>
  )
}