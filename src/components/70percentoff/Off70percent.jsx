import React from 'react'
import chegirma from '../../assets/chegirma.png'

function Off70percent() {
  return (
    <section className=" py-16 px-4" style={{ padding: '1.25rem' }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-1 max-w-md">
            <img 
              src={chegirma} 
              alt="70%" 
              className="w-full h-auto"
            />
          </div>

          <div className="flex-1 max-w-xl">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
              The best finance stack for entrepreneurs
            </h2>
            
            <p className="text-gray-600 text-lg leading-relaxed">
              70% of companies switch to us from their DIY or legacy system. Now, get your bookkeeping, tax prep and CFO problems, solved. Complete our{' '}
              <a href="#" className="text-blue-600 hover:underline">
                contact form
              </a>
              , and find out why 9 out of 10 customers recommend us.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Off70percent