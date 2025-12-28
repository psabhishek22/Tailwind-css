import { Calendar, Clock, Image as ImageIcon, ChevronLeft } from "lucide-react";
import { ArrowRight, CircleAlert } from 'lucide-react'

export default function BookingHeader() {
    const tiles ="bg-gray-300 text-sm font-semibold rounded-md px-3 shadow-md"
    const fieldName ="text-sm text-gray-500"
  return (
    /* 1. Main Container to hold everything */
    <div className="min-h-screen bg-gray-200 font-sans">
      
      {/* 2. Added Header (Item 4) */}
      <div className="bg-[#1a1c24] text-white p-4 pt-10 flex items-center gap-4">
        <button className="w-10 h-10 border border-gray-600 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">
          <ChevronLeft size={20} />
        </button>
        <h1 className="text-sm font-bold tracking-widest uppercase">
          Service Details
        </h1>
      </div>

      {/* 3. Your Original Code Logic (starts here) */}
      <div className="bg-[#EDEDED] px-4 pt-4 pb-6 rounded-b-3xl shadow-md">

        {/* Profile Row */}
        <div className="flex items-center gap-3">
          <img
            src="/profile.png" // Ensure this path is correct or use a placeholder
            alt="profile"
            className="w-11 h-11 rounded-full object-cover"
          />
          <div>
            <p className="text-sm font-semibold text-gray-900">
              Nazrul Islam
            </p>
            <p className="text-xs text-gray-500">
              Electrician ⚡
            </p>
          </div>
        </div>

        {/* Booking ID */}
        <p className="text-xs text-gray-400 mt-2">
          Booking Id : 123421
        </p>

        {/* Title */}
        <div className="mt-4">
          <label className="text-xs text-gray-500">Title</label>
          <div className="bg-white rounded-lg px-4 py-3 mt-1 text-sm shadow-sm">
            Change Bulb
          </div>
        </div>

        {/* Description */}
        <div className="mt-4">
          <label className="text-xs text-gray-500">Description</label>
          <div className="bg-white rounded-lg px-4 py-3 mt-1 text-sm shadow-sm text-gray-600">
            Filled dfdfd sdfdsfdsfd
          </div>
        </div>

        {/* Images */}
        <div className="mt-4">
          <label className="text-xs text-gray-500">Images & Videos</label>
          <div className="flex gap-3 mt-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="w-14 h-14 bg-white rounded-lg flex items-center justify-center shadow-sm"
              >
                <ImageIcon className="text-gray-400" size={20} />
              </div>
            ))}
            <div className="w-14 h-14 bg-white rounded-lg flex items-center justify-center shadow-sm text-xl font-bold text-gray-500">
              +
            </div>
          </div>
        </div>

        {/* Availability */}
        <div className="mt-4">
          <label className="text-xs text-gray-500">Availability</label>

          <div className="flex items-center gap-2 mt-2">
            <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg shadow-sm text-xs">
              <Calendar size={14} />
              12/12/2020
            </div>
            <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg shadow-sm text-xs">
              <Clock size={14} />
              12:00 PM
            </div>
          </div>

          <div className="flex items-center gap-2 mt-2">
            <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg shadow-sm text-xs">
              <Calendar size={14} />
              12/12/2020
            </div>
            <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg shadow-sm text-xs">
              <Clock size={14} />
              12:00 PM
            </div>
          </div>
        </div>
      </div>
      {/* 4. Your Original Code Logic (ends here) */}
      <button className="mt-5 w-full bg-gray-900 hover:bg-gray-800 text-white py-2 rounded-full flex justify-center px-6 relative">
       Completed
        </button>

<div className='bg-gray-300 min-h-screen px-8 py-3'>
        <div className='bg-white p-4 rounded-xl shadow-[0_4px_6px_rgba(75,75,75,0.45)]'>
            <h2 className='font-bold'>Appointment</h2> 
            {/* ------------appointent data and time----- */}
     <div className='flex gap-2 justify-center'>
        <div className={tiles}>Jan 10,2024</div>
        <div className={tiles}>9:45 am</div>
     </div>
     <h4 className='text-sm font-semibold '>Invoice</h4>
    <div className='flex justify-between px-4'>
        <div className={fieldName}>SI.no</div>
        <div className={fieldName}>Description</div>
        <div className={fieldName}>Qty</div>
        <div className={fieldName}>Price</div>
        <div className={fieldName}>Total</div>
    </div>
    <div className='flex justify-between px-4'>
        <div className={fieldName}>1</div>
        <div className={fieldName}>Bulb Change</div>
        <div className={fieldName}>1</div>
        <div className={fieldName}>300</div>
        <div className={fieldName}>300</div>
    </div>
        <div className='flex gap-2 justify-end px-4 mt-8'>
        <div className={fieldName}>Grand Total</div>
        <div className={fieldName}>300</div>
    </div> 
    <p className={fieldName}>Teams and conditions</p>
    <p className={fieldName}>Valid up to 1 month</p>
    <div className='flex gap-2 '>
        <p className='text-sm text-red-600'>Additional Requirement</p>
        <span><CircleAlert className='text-red-600'/></span>
    </div>
    <ul className='text-sm text-gray-500 px-10'>
        <li>Provide Ladder</li>
        <li>Bulb should be provided</li>
    </ul>
    
   </div>
   <button className="mt-5 w-full bg-gray-900 hover:bg-gray-800 text-white py-2 rounded-full flex justify-center px-6 relative">
       Complete Payment
          <span className="bg-white text-gray-950 rounded-full w-8 h-8 flex items-center justify-center absolute top-1 bottom-0 right-1">
           <ArrowRight/>
          </span>
        </button>
        <button className="mt-4 w-full bg-red-900 hover:bg-red-800 text-white py-2 rounded-full flex justify-center px-6 relative">
       Raise a Complaint
          <span className="bg-white text-red-900 rounded-full w-8 h-8 flex items-center justify-center absolute top-1 bottom-0 right-1">
           <ArrowRight/>
          </span>
        </button>
    </div>
    </div>
  );
}