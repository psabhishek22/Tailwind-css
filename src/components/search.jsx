import React, { useState } from 'react';

import { CiSearch } from "react-icons/ci";

const Search = () => {
  // --- States ---
  const [searchQuery, setSearchQuery] = useState('');
  const [isHistoryVisible, setIsHistoryVisible] = useState(false);
  const [activeDistance, setActiveDistance] = useState('Near By'); // State for filter buttons
  const [searchHistory, setSearchHistory] = useState([]);

  // --- Handlers ---
  const deleteHistoryItem = (itemToDelete, e) => {
    e.stopPropagation(); 
    setSearchHistory(searchHistory.filter(item => item !== itemToDelete));
  };

  const handleSearchSubmit = (e) => {
    if (e.key === 'Enter' && searchQuery.trim() !== '') {
      if (!searchHistory.includes(searchQuery)) {
        setSearchHistory([searchQuery, ...searchHistory]);
      }
      setSearchQuery('');
      setIsHistoryVisible(false);
    }
  };

  return (
    <div className="max-w-xxl mx-auto bg-white min-h-screen font-sans relative overflow-x-hidden">
      <div className="px-4 space-y-4 pb-10">
        
        {/* Item 10: Search Bar with History Dropdown */}
        <section className="relative z-50 mt-6">
          <div className="relative flex items-center mb-4">
            <input 
              className="w-full py-4 px-12 bg-[#7c6e66] text-white rounded-2xl placeholder-gray-200 outline-none shadow-md transition-all"
              placeholder="Search for.."
              value={searchQuery}
              onFocus={() => setIsHistoryVisible(true)}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearchSubmit}
            />
            <span className="absolute left-4 opacity-70"><CiSearch className='text-white'/></span>
            {/* Filter Icon inside Search Bar */}
            <div className="absolute right-3 p-2 bg-white rounded-xl shadow-sm cursor-pointer">
               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7c6e66" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="4" y1="21" x2="4" y2="14"></line>
                  <line x1="4" y1="10" x2="4" y2="3"></line>
                  <line x1="12" y1="21" x2="12" y2="12"></line>
                  <line x1="12" y1="8" x2="12" y2="3"></line>
                  <line x1="20" y1="21" x2="20" y2="16"></line>
                  <line x1="20" y1="12" x2="20" y2="3"></line>
                  <line x1="1" y1="14" x2="7" y2="14"></line>
                  <line x1="9" y1="8" x2="15" y2="8"></line>
                  <line x1="17" y1="16" x2="23" y2="16"></line>
               </svg>
            </div>
          </div>

          <div className="flex bg-white border border-gray-100 rounded-full p-1 shadow-sm">
            {['Near By', '10 KM', 'All'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveDistance(tab)}
                className={`flex-1 py-2 rounded-full text-xs font-bold transition-all duration-300 ${
                  activeDistance === tab 
                  ? 'bg-[#1a1c24] text-white shadow-md' 
                  : 'text-gray-500 hover:bg-gray-50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Search History Dropdown */}
          {isHistoryVisible && searchHistory.length > 0 && (
            <>
              <div 
                className="fixed inset-0 z-[-1]" 
                onClick={() => setIsHistoryVisible(false)} 
              />
              <div className="absolute top-16 w-full bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50">
                <div className="p-2">
                  <p className="text-[10px] font-bold text-gray-400 px-3 py-1 uppercase">Recent Searches</p>
                  {searchHistory.map((item, index) => (
                    <div 
                      key={index}
                      className="flex justify-between items-center px-3 py-3 hover:bg-gray-50 cursor-pointer group rounded-xl"
                      onClick={() => {
                        setSearchQuery(item);
                        setIsHistoryVisible(false);
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-gray-400 text-sm">🕒</span>
                        <span className="text-sm text-gray-700 font-medium">{item}</span>
                      </div>
                      <button 
                        onClick={(e) => deleteHistoryItem(item, e)}
                        className="p-1 hover:bg-red-50 rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <span className="text-red-400 text-xs font-bold">✕</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}           
        </section>
      </div>
    </div>
  );
};

export default Search;