import React from 'react'

export default function Contact() {
  return (
    <section className="mt-12 md:mt-16 mb-8">
      {/* <h2 style={{ fontFamily: 'vfc, sans-serif' }}className="text-2xl md:text-3xl font-bold text-white mb-6 md:mb-8 valorant-glow text-center">*/}
      <h2 style={{ fontFamily: 'vfc, sans-serif' }}className="text-2xl md:text-3xl font-bold text-white mb-6 md:mb-8 gold-gradient-text text-center">
        CONTACT US
      </h2>
      
      {/* Responsive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Sports Coordinators */}
        <div className="liquid-glass p-4 rounded-xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white text-base">🏆</span>
            </div>
            <h3 className="text-lg font-bold text-white">Sports Coordinators</h3>
          </div>
          
          <div className="space-y-3">
            <div className="liquid-glass p-3 rounded-lg">
              <h4 className="font-semibold text-white text-sm mb-1">Anandhu M Nair</h4>
              <p className="text-amber-200 text-xs mb-1">S6 CS2</p>
              <p className="text-gray-300 text-xs">📞 +91 97475 06283</p>
            </div>
            <div className="liquid-glass p-3 rounded-lg">
              <h4 className="font-semibold text-white text-sm mb-1">Anugraha Rachel Benny</h4>
              <p className="text-amber-200 text-xs mb-1">S6 CC</p>
              <p className="text-gray-300 text-xs">📞 +91 88489 35056</p>
            </div>
          </div>
        </div>

        {/* Technical Support */}
        <div className="liquid-glass p-4 rounded-xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white text-base">⚙️</span>
            </div>
            <h3 className="text-lg font-bold text-white">Technical Support</h3>
          </div>
          
          <div className="space-y-3">
            <div className="liquid-glass p-3 rounded-lg">
              <h4 className="font-semibold text-white text-sm mb-1">Yashas R Nair</h4>
              <p className="text-amber-200 text-xs mb-1">S6 CS2</p>
              <p className="text-gray-300 text-xs">📞 +91 88912 65706</p>
            </div>
            <div className="liquid-glass p-3 rounded-lg">
              <h4 className="font-semibold text-white text-sm mb-1">Shalvin</h4>
              <p className="text-amber-200 text-xs mb-1">S6 CC</p>
              <p className="text-gray-300 text-xs">📞 +91 99950 99331</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}