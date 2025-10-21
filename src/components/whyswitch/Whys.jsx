import React from 'react'
import software from '../../assets/software.png'
import cashflow from '../../assets/cashflow.png'
import support from '../../assets/support.png'

function Whys() {
  return (
    <section className=" mt-8" style={{ padding: '1.25rem',
        marginTop: '6rem'
     }}>
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12">
          Why Switch?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="space-y-4">
            <img 
              src={software} 
              alt="Powerful software" 
              className="w-24 h-24 object-contain"
            />
            <h3 className="text-xl font-bold text-gray-900">
              Powerful software
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Included in our service, each customer gets in-house software to access live{' '}
              <a href="#" className="text-blue-600 hover:underline">
                financial dashboards
              </a>{' '}
              and real-time management reports.
            </p>
          </div>

          <div className="space-y-4">
            <img 
              src={cashflow} 
              alt="Track cashflow" 
              className="w-24 h-24 object-contain"
            />
            <h3 className="text-xl font-bold text-gray-900">
              Track cashflow
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Stay on top of your working capital,{' '}
              <a href="#" className="text-blue-600 hover:underline">
                taxes
              </a>
              , and cashflow, to ensure your business is performing at its best.
            </p>
          </div>

          <div className="space-y-4">
            <img 
              src={support} 
              alt="Award winning support" 
              className="w-24 h-24 object-contain"
            />
            <h3 className="text-xl font-bold text-gray-900">
              Award winning support
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Expect the best from us. Get a dedicated finance team that will handle all your accounting, R&D credits and CFO needs.
            </p>
          </div>
        </div>

        <button className=" cursor-pointer bg-[#F7B2B7] text-gray-900 font-medium rounded-full hover:bg-pink-300 transition-colors"
          style={{ padding: '0.75rem 1.5rem', marginTop: '4rem' }}>
          Discover what we do
        </button>
      </div>
    </section>
  )
}

export default Whys