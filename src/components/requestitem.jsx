import React, { useState } from 'react';
// These icons are from the lucide-react library
import { MapPin, Pencil, Bookmark, Star } from 'lucide-react';

const RequestItem = () => {
  // Sample Data
  const [providers] = useState([
    { id: 1, name: 'Thomas', distance: '3 km', price: '280 - 300', rating: 4.2, reviews: 78, booked: true },
  ]);

  return (
    // Background container (Light Grey)
    <div className="min-h-screen bg-[#e5e7eb] p-4 flex justify-center">
      <div className="w-full max-w-xxl">
        {/* LIST SECTION */}
        <div className="space-y-4">
          {providers.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl overflow-hidden flex shadow-md h-32 border border-gray-100">
              {/* Left Side: Black Image Placeholder */}
              <div className="w-1/3 bg-black"></div>

              {/* Right Side: Details */}
              <div className="w-2/3 p-3 relative flex flex-col justify-center">
                {/* Distance Label */}
                <span className="text-orange-500 text-[10px] font-bold uppercase tracking-wide">
                  {item.distance} away
                </span>
                
                {/* Name & Bookmark Icon */}
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-bold text-gray-800 leading-tight">{item.name}</h3>
                  {item.booked && (
                    <div className="flex flex-col items-center">
                      <Bookmark size={18} className="fill-emerald-500 text-emerald-500" />
                      <span className="text-[8px] text-emerald-500 font-bold leading-none mt-1">Booked Ones</span>
                    </div>
                  )}
                </div>

                {/* Price */}
                <p className="text-gray-900 font-extrabold text-md mt-1">₹{item.price}</p>

                {/* Rating & Reviews */}
                <div className="flex justify-center mt-1 text-xs text-gray-400 font-medium">
                  <Star size={12} className="fill-yellow-400 text-yellow-400 mr-1" />
                  <span className="text-gray-700 font-bold">{item.rating}</span>
                  <span className="mx-2 text-gray-300">|</span>
                  <span>{item.reviews} reviews</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RequestItem;