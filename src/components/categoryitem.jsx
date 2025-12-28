import React, { useState } from 'react';

const CategoryItem = ({ label, icon, active }) => (
  <div className="flex flex-col items-center flex-shrink-0">
    <div className={`w-20 h-20 rounded-[1.5rem] flex items-center justify-center bg-black shadow-sm ${active ? 'border-blue-500' : 'border-gray-200'}`}>
      <span className="text-2xl">{icon}</span>
    </div>
    <span className="text-xs mt-2 text-gray-600 font-medium">{label}</span>
  </div>
);
const Category = () => {
  return (
    <div className="max-w-xxl mx-auto bg-white min-h-screen font-sans">
        {/* Header */}
        <header className="flex justify-between items-center p-4 pt-8">
            <div className="flex items-center gap-3">

            <section>
                <div className="flex gap-5 overflow-x-auto pb-2 no-scrollbar">
                    <CategoryItem label="Cake Delivery"/>
                </div>
            </section>

            </div>
        </header>
    </div>
    );
};

export default Category;