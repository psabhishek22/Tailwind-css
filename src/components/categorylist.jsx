import React, { useState } from 'react';

const CategoryItem = ({ label, icon, active }) => (
  <div className="flex flex-col items-center flex-shrink-0">
    <div className={`w-25 h-25 rounded-full border flex items-center justify-center bg-black shadow-sm ${active ? 'border-blue-500' : 'border-gray-200'}`}>
      <span className="text-2xl">{icon}</span>
    </div>
    <span className="text-xs mt-2 text-gray-600 font-medium">{label}</span>
  </div>
);

const CategoryList = () => {
  return (
    <div className="max-w-xxl mx-auto bg-white min-h-screen font-sans">
        <div className="px-4 space-y-8 pb-10">
          <section>
            <div className="flex justify-between items-center mb-5">
              <h3 className="font-bold text-xl text-gray-800">Services Category</h3>
              <button className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">SEE ALL</button>
            </div>
            <div className="flex gap-5 overflow-x-auto pb-2 no-scrollbar">
              <CategoryItem label="Cleaning"/>
              <CategoryItem label="Electrical"/>
              <CategoryItem label="Delivery"/>
              <CategoryItem label="Beauty"/>
              <div className="flex items-center pl-2">
                <span className="text-gray-400 text-xl font-light">›</span>
              </div>
            </div>
          </section>
        </div>
    </div>
  );
};

export default CategoryList;