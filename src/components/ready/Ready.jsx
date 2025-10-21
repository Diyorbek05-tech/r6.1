import React from "react";

function Ready() {
  return (
    <div className="bg-[#8BD4D6] flex justify-between items-center px-10 py-10 rounded-2xl" style={{padding: '80px'}}>
      <div>
        <h2 className="text-4xl font-bold text-gray-900">
          Ready to Switch? It's simple.
        </h2>
        <p className="text-sm text-gray-700 mt-1">Speak to an expert today</p>
      </div>
      <button className="bg-black text-white rounded-full font-medium hover:bg-gray-800 transition" style={{padding: '1rem'}}>
        Get Started
      </button>
    </div>
  );
}

export default Ready;
