import React from 'react'
import hub from '../../assets/hub.png'

function Hub() {
  return (
    <section className="bg-white py-16 px-4" style={{margin: ' 6rem 0', padding: '1.5rem' }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-1 max-w-xl">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              The AC Hub
            </h2>
            
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Explore our dedicated online resources. We've got the tips, tricks and online accounting know-how for business success.
            </p>
            
            <button className="px-8 py-3 bg-pink-200 text-gray-900 font-medium rounded-full hover:bg-pink-300 transition-colors">
              View Hub
            </button>
          </div>

          <div className="flex-1 max-w-xl">
            <img 
              src={hub} 
              alt="AC Hub Resources" 
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hub