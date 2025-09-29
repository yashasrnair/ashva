import React from 'react'

export default function Contact() {
  return (
    <section className="mt-16">
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 valorant-glow">
        CONTACT US
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Sports Coordinators */}
        <div className="liquid-glass p-6 rounded-2xl">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">🏆</span>
            </div>
            Sports Coordinators
          </h3>
          
          <div className="space-y-4">
            <div className="liquid-glass p-4 rounded-xl">
              <h4 className="font-semibold text-white mb-2">Cricket & Football</h4>
              <p className="text-amber-200 text-sm mb-1">Arjun Sharma</p>
              <p className="text-gray-300 text-sm">📞 +91 98765 43210</p>
              <p className="text-gray-300 text-sm">📧 arjun.sports@ashva.edu</p>
            </div>
            
            <div className="liquid-glass p-4 rounded-xl">
              <h4 className="font-semibold text-white mb-2">Basketball & Volleyball</h4>
              <p className="text-amber-200 text-sm mb-1">Priya Patel</p>
              <p className="text-gray-300 text-sm">📞 +91 98765 43211</p>
              <p className="text-gray-300 text-sm">📧 priya.sports@ashva.edu</p>
            </div>
            
            <div className="liquid-glass p-4 rounded-xl">
              <h4 className="font-semibold text-white mb-2">Athletics & Swimming</h4>
              <p className="text-amber-200 text-sm mb-1">Rahul Kumar</p>
              <p className="text-gray-300 text-sm">📞 +91 98765 43212</p>
              <p className="text-gray-300 text-sm">📧 rahul.sports@ashva.edu</p>
            </div>
          </div>
        </div>

        {/* Web Admin & Technical */}
        <div className="liquid-glass p-6 rounded-2xl">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">⚙️</span>
            </div>
            Technical Support
          </h3>
          
          <div className="space-y-4">
            <div className="liquid-glass p-4 rounded-xl">
              <h4 className="font-semibold text-white mb-2">Web Administrator</h4>
              <p className="text-amber-200 text-sm mb-1">Dev Anand</p>
              <p className="text-gray-300 text-sm">📞 +91 98765 43213</p>
              <p className="text-gray-300 text-sm">📧 admin@ashva.edu</p>
            </div>
            
            <div className="liquid-glass p-4 rounded-xl">
              <h4 className="font-semibold text-white mb-2">Live Updates & Scoring</h4>
              <p className="text-amber-200 text-sm mb-1">Maya Gupta</p>
              <p className="text-gray-300 text-sm">📞 +91 98765 43214</p>
              <p className="text-gray-300 text-sm">📧 updates@ashva.edu</p>
            </div>
            
            <div className="liquid-glass p-4 rounded-xl">
              <h4 className="font-semibold text-white mb-2">General Enquiries</h4>
              <p className="text-amber-200 text-sm mb-1">ASHVA Help Desk</p>
              <p className="text-gray-300 text-sm">📞 +91 98765 43215</p>
              <p className="text-gray-300 text-sm">📧 info@ashva.edu</p>
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Contact */}
      <div className="mt-8 liquid-glass p-6 rounded-2xl text-center">
        <h3 className="text-lg font-bold text-white mb-4">
          🚨 Emergency Contact During Events
        </h3>
        <p className="text-amber-200 font-semibold text-lg mb-2">Event Control Room</p>
        <p className="text-white font-bold text-xl">📞 +91 98765 43200</p>
        <p className="text-gray-300 text-sm mt-2">Available 24/7 during ASHVA events</p>
      </div>
    </section>
  )
}