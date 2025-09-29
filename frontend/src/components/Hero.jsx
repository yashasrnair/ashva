import React from 'react'

export default function Hero() {
  return (
    <section className="relative min-h-[70vh] md:min-h-[80vh] overflow-hidden">
      {/* Background with Valorant-style gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-900/30 via-red-900/40 to-black"></div>
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-amber-400/30"></div>
        <div className="absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2 border-amber-400/30"></div>
        <div className="absolute bottom-8 left-8 w-16 h-16 border-l-2 border-b-2 border-amber-400/30"></div>
        <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-amber-400/30"></div>
        <div className="absolute top-20 right-20 w-64 h-0.5 bg-gradient-to-r from-amber-400/20 to-transparent transform rotate-12"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-8 md:py-16 flex items-center min-h-[70vh] md:min-h-[80vh]">
        <div className="w-full relative">
          {/* Massive ASHVA text */}
          <div className="relative mb-8">
            <h1 className="text-[6rem] md:text-[15rem] lg:text-[20rem] font-black leading-none tracking-tighter lunar-gradient-text select-none">
              ASHVA
            </h1>
            
            {/* Logo positioned like the gun */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="w-24 h-24 md:w-32 md:h-32 lg:w-48 lg:h-48 liquid-glass rounded-3xl flex items-center justify-center logo-glow">
                <div className="w-16 h-16 md:w-20 md:h-20 lg:w-32 lg:h-32 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-2xl">
                  <span className="text-white font-bold text-lg md:text-2xl lg:text-4xl">A</span>
                </div>
              </div>
            </div>
          </div>

          {/* Description text */}
          <div className="mb-6">
            <p className="text-base md:text-lg lg:text-xl text-amber-200/90 font-medium tracking-wide max-w-2xl">
              little bit about the event an small discription passage
            </p>
          </div>

          {/* Event info badges */}
          <div className="flex flex-wrap gap-3">
            <div className="liquid-glass px-4 py-2 md:px-6 md:py-3 rounded-xl">
              <span className="text-amber-300 font-semibold text-sm md:text-base">VCT 2024</span>
            </div>
            <div className="liquid-glass px-4 py-2 md:px-6 md:py-3 rounded-xl">
              <span className="text-amber-300 font-semibold text-sm md:text-base">LIVE EVENT</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}