import React, { useState } from 'react';

const TopServiceProvider = () => {

  return (
    <div className="max-w-xxl mx-auto bg-white min-h-screen font-sans">
      <div className="px-4 space-y-8 pb-10">

        <section>
          <div className="flex justify-between items-center mb-5">
            <h3 className="font-bold text-lg text-gray-800">Top Service Providers</h3>
            <button className="text-[10px] font-bold text-gray-400 uppercase flex items-center gap-1 hover:text-gray-600 transition-colors">
              SEE ALL <span>›</span>
            </button>
          </div>
          <div className="flex gap-4 overflow-x-auto no-scrollbar">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-20 h-20 bg-black rounded-[1.5rem] flex-shrink-0 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer" />
            ))}
          </div>
        </section>

      </div>
    </div>
);
};

export default TopServiceProvider;