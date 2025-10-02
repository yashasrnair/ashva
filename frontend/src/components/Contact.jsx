import React from 'react'

export default function Contact() {
  return (
    <section className="mt-12 md:mt-16">
      {/* Centered Section Title */}
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 md:mb-8 valorant-glow text-center">
        CONTACT US
      </h2>
      
      {/* Responsive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8">
        {/* Sports Coordinators */}
        <div className="liquid-glass p-4 md:p-6 rounded-xl md:rounded-2xl">
          <div className="flex items-center gap-3 mb-4 md:mb-6">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white text-base md:text-lg">🏆</span>
            </div>
            <h3 className="text-lg md:text-xl font-bold text-white">
              Sports Coordinators
            </h3>
          </div>
          
          <div className="space-y-3 md:space-y-4">
            <div className="liquid-glass p-3 md:p-4 rounded-lg md:rounded-xl">
              <h4 className="font-semibold text-white text-sm md:text-base mb-1 md:mb-2">Anandhu M Nair</h4>
              <p className="text-amber-200 font-medium text-sm mb-1">S5 CS2</p>
              <p className="text-gray-300 text-xs md:text-sm">📞 +91 97475 06283</p>
            </div>
            
            <div className="liquid-glass p-3 md:p-4 rounded-lg md:rounded-xl">
              <h4 className="font-semibold text-white text-sm md:text-base mb-1 md:mb-2">Anugraha Rachel Benny</h4>
              <p className="text-amber-200 font-medium text-sm mb-1">S5 CC</p>
              <p className="text-gray-300 text-xs md:text-sm">📞 +91 88489 35056</p>
            </div>
            
          </div>
        </div>

        {/* Technical Support */}
        <div className="liquid-glass p-4 md:p-6 rounded-xl md:rounded-2xl">
          <div className="flex items-center gap-3 mb-4 md:mb-6">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white text-base md:text-lg">⚙️</span>
            </div>
            <h3 className="text-lg md:text-xl font-bold text-white">
              Technical Support
            </h3>
          </div>
          
          <div className="space-y-3 md:space-y-4">
            <div className="liquid-glass p-3 md:p-4 rounded-lg md:rounded-xl">
              <h4 className="font-semibold text-white text-sm md:text-base mb-1 md:mb-2">Yashas R Nair</h4>
              <p className="text-amber-200 font-medium text-sm mb-1">S5 CS2 </p>
              <p className="text-gray-300 text-xs md:text-sm">📞 +91 88912 65706</p>
            </div>
            
            <div className="liquid-glass p-3 md:p-4 rounded-lg md:rounded-xl">
              <h4 className="font-semibold text-white text-sm md:text-base mb-1 md:mb-2">Shalvin</h4>
              <p className="text-amber-200 font-medium text-sm mb-1">S5 CC </p>
              <p className="text-gray-300 text-xs md:text-sm">📞 +91 99950 99331</p>
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Contact - Full Width */}
      <div className="mt-6 md:mt-8 liquid-glass p-4 md:p-6 rounded-xl md:rounded-2xl text-center">
        <div className="flex items-center justify-center gap-2 mb-3 md:mb-4">
          <span className="text-xl">🚨</span>
          <h3 className="text-base md:text-lg font-bold text-white">
            Emergency Contact During Events
          </h3>
        </div>
        <p className="text-amber-200 font-semibold text-base md:text-lg mb-2">Event Control Room</p>
        <p className="text-white font-bold text-lg md:text-xl mb-2">📞 +91 98765 43200</p>
        <p className="text-gray-300 text-xs md:text-sm">Available 24/7 during ASHVA events</p>
      </div>
    </section>
  )
}