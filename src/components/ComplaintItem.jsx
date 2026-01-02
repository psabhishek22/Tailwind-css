import { ArrowRight, Calendar, CalendarDays, CircleAlert, Clock, X } from 'lucide-react'
import React from 'react'
import { IoChevronBackCircleOutline, IoSearch, IoOptionsOutline, IoGrid, IoBookmark, IoRefresh, IoCalendar, IoAdd, IoHelpCircle } from "react-icons/io5";

export default function ComplaintItem() {
    const textStyle ="text-gray-500 text-sm"
  return (
    <div>
    <div className="bg-gray-800 text-white p-4 pt-4 flex justify-between items-center shrink-0">
                <button className="text-white hover:opacity-80 transition-opacity">
                    <IoChevronBackCircleOutline size={25}/>
                </button>
                <h1 className="text-md font-bold tracking-widest uppercase absolute left-15">Jobs</h1>
                <div className="flex gap-4">
                    <IoOptionsOutline size={24} className="cursor-pointer" />
                    <IoSearch size={24} className="cursor-pointer" />
                </div>
            </div>
   <div className="relative bg-white rounded-2xl shadow-[0_4px_6px_rgba(75,75,75,0.45)] p-4 w-full px-8 mt-4">



      {/* Left Accent */}
      <div className="absolute left-0 top-0 h-full w-4 bg-green-700 rounded-l-2xl"></div>

      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <h2 className="font-bold text-lg text-blue-900">Tap Repair</h2>
          <span className="text-xs text-grey-600 cursor-pointer underline">View</span>
        </div>
        <button className="text-gray-400 text-xl"><X/></button>
      </div>
      {/* ----------------User-------------- */}
      <div className=' flex flex-col'>
        <div className='flex gap-3 justify-start'>
            <div className='bg-blue-300 rounded-full h-5 w-5'> </div>
            <p>Keshavan</p>
        </div>
        <p className={textStyle}>Pending</p>
      </div>

      {/* -----------------Time and date-------------- */}
      <div className='flex justify-between mt-2'>
        <div className='flex gap-3'>
            <span><CalendarDays className='text-red-400'/></span>
        <p className={textStyle}>March 20,2020</p>
        </div>
        <div className='flex gap-3'>
            <span><Clock className='text-yellow-300'/></span>
        <p className={textStyle}>09:00 - 10:00</p>
        </div>  
      </div>

     {/*  ----------------Amount ------------------------ */}
     <div className='mt-1 flex justify-between'>
        <p className={textStyle}>Amount: 300/-</p>
        <div className='flex gap-3'>
            <span><CircleAlert className='text-red-400'/></span>
            <p className='text-red-500 text-xs'>Additional Requirement</p>
        </div>
     </div>
     {/* -----------------------button ------------------- */}
      <button className="mt-4 w-full bg-green-700 text-white text-sm shadow-lg rounded-full flex justify-center text-center py-1 px-6 relative">
        Chat/Call
          <span className="bg-white w-5 h-5 text-green-700 rounded-full  flex items-center justify-center absolute top-1 bottom-0 right-1">
           <ArrowRight/>
          </span>
        </button>
    </div>
    <div className='fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md z-50'>
                    <div className='bg-[#7c6e66] rounded-full p-3 flex justify-around items-center shadow-2xl text-white'>
                        <button className="hover:scale-110 transition-transform"><IoGrid size={22} /></button>
                        <button className="hover:scale-110 transition-transform"><IoBookmark size={22} /></button>
                        <button className="hover:scale-110 transition-transform"><IoRefresh size={22} /></button>
                        <button className="hover:scale-110 transition-transform"><IoCalendar size={22} /></button>
                        <button className="hover:scale-110 transition-transform"><IoAdd size={22} /></button>
                        <button className="hover:scale-110 transition-transform"><IoHelpCircle size={22} /></button>
                    </div>
                </div>
    </div>
  );
}