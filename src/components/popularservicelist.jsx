import React, { useState } from 'react';

const PopularServiceList = () => {
  const [activeCategory, setActiveCategory] = useState('Plumbing');
  
  return (
    <div className="max-w-xxl mx-auto bg-white min-h-screen font-sans">
        <div className="px-4 space-y-8 pb-10">
            <section>
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-lg text-gray-800">Popular Services</h3>
                <button className="text-[10px] font-bold text-gray-400 uppercase tracking-wider hover:text-gray-600 transition-colors">SEE ALL</button>
              </div>
              <div className="flex gap-2 overflow-x-auto mb-6 no-scrollbar pb-1">
                {['All', 'Plumbing', 'Electrical', 'Health'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 rounded-full text-[11px] font-bold whitespace-nowrap transition-all ${
                  activeCategory === cat 
                  ? 'bg-[#1a1c24] text-white shadow-lg' 
                  : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                  }`}
                  >
                  {cat}
                </button>
              ))}
              </div>
              <div className="flex overflow-x-auto pb-4 no-scrollbar snap-x">
                {/* Conditional Rendering or dynamic mapping would go here based on activeCategory */}
                <ServiceCard 
                  category="Plumbing" 
                  title="Complete Residential Plumbing" 
                  price="₹100-200" 
                  rating="4.2" 
                  reviews="7830" 
                />
                <ServiceCard 
                  category="Plumbing" 
                  title="Emergency Leak Repair" 
                  price="₹300-500" 
                  rating="4.8" 
                  reviews="120" 
                />
              </div>
            </section>
        </div>
    </div>
);
};

const ServiceCard = ({ title, category, price, rating, reviews }) => (
  <div className="min-w-[260px] bg-white border border-gray-100 rounded-[2.5rem] overflow-hidden shadow-sm mr-4 snap-center cursor-pointer hover:shadow-md transition-shadow group">
    <div className="h-36 bg-black relative">
       {/* Image Overlay Effect */}
       <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
    </div>
    <div className="p-5">
      <div className="flex justify-between items-start">
        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{category}</span>
        <button className="text-gray-400 hover:text-teal-600 transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
        </button>
      </div>
      <h3 className="font-bold text-sm mt-1 text-gray-800 leading-tight">{title}</h3>
      <div className="flex items-center gap-2 mt-4 text-[10px] font-bold text-gray-500">
        <span className="text-gray-900 text-xs">{price}</span>
        <span className="text-gray-200">|</span>
        <span className="text-yellow-500 flex items-center gap-0.5">⭐ {rating}</span>
        <span className="text-gray-200">|</span>
        <span className="text-gray-400">{reviews} Reviews</span>
      </div>
    </div>
  </div>
);

export default PopularServiceList;