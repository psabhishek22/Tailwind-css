import React, { useState } from 'react';

const Banner = () => {

  return (
    <div className="max-w-xxl mx-auto bg-white min-h-screen font-sans">
        <div className="px-4 space-y-8 pb-10">
          <section className="relative bg-[#252830] text-white p-8 rounded-[2.5rem] overflow-hidden shadow-xl active:scale-[0.98] transition-transform cursor-pointer">
            <div className="relative z-10">
              <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">25% OFF*</p>
              <h2 className="text-2xl font-bold mt-1">Today's Special</h2>
              <p className="text-[11px] mt-3 max-w-[180px] leading-relaxed text-gray-300 font-medium">
                Get a Discount for Every Course Order only Valid for Today.!
              </p>
              <button className="mt-0 text-[10px] font-bold tracking-tighter uppercase border-b absolute right-1 border-white hover:text-yellow-400 hover:border-yellow-400 transition-colors">
                SEE ALL
              </button>
            </div>
          </section>
        </div>
    </div>
);
};

export default Banner;