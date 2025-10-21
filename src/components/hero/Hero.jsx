import React from 'react'
import comp from '../../assets/computer.png'

const Hero = () => {
  return (
    <section className="bg-white py-16 px-8" style={{ padding: '1.25rem' }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-1 max-w-xl">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Get your finances right
            </h1>
            
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Get your finances right with Accountancy Cloud. We offer the best accounting, R&D credits and CFO services for ambitious businesses who want to grow.
            </p>
            
            <div className="space-y-4">
              <p className="text-gray-900 font-medium">
                Switching to us is simple
              </p>
              
              <button className="px-8 py-3 bg-black text-white font-medium rounded-full hover:bg-gray-800 transition-colors">
                Talk to us
              </button>
            </div>
          </div>

          <div className="flex-1 max-w-2xl">
            <img 
              src={comp} 
              alt="Dashboard Preview" 
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero