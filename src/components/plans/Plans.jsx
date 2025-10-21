import React from 'react'
import early from '../../assets/early.png'
import scaleup from '../../assets/scaleup.png'
import higher from '../../assets/high.png'

function Plans() {
  return (
    <section className="py-16 px-4" style={{ backgroundColor: '#FDECED', padding: '1.5rem' }}>
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12">
          Plans built for growth
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <img 
              src={early} 
              alt="Early stage startup" 
              className="w-32 h-32 object-contain"
            />
            <h3 className="text-xl font-bold text-gray-900">
              Early stage startup
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Need your accounting system set up? Learn financial best practice and prime your business for the next stage of growth. We get you moving quickly with an accounting solution that does what you need.
            </p>
          </div>

          <div className="space-y-4">
            <img 
              src={scaleup} 
              alt="Scale up" 
              className="w-32 h-32 object-contain"
            />
            <h3 className="text-xl font-bold text-gray-900">
              Scale up
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Spend less time worrying about your finances and more time shaping your company's future. Get your bookkeeping, R&D credits and CFO problems, solved.
            </p>
          </div>

          <div className="space-y-4">
            <img 
              src={higher} 
              alt="High growth" 
              className="w-32 h-32 object-contain"
            />
            <h3 className="text-xl font-bold text-gray-900">
              High growth
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Gain the financial accuracy, visibility, and real-time analysis you need to make smarter decisions, drive efficiency, and achieve total organizational alignment.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Plans