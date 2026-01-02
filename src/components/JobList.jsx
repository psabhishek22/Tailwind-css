import React, { useState } from 'react'
import JobItem from './JobItem';
import { IoChevronBackCircleOutline, IoSearch, IoOptionsOutline, IoGrid, IoBookmark, IoRefresh, IoCalendar, IoAdd, IoHelpCircle } from "react-icons/io5";

export default function JobLists() {
    const [active, setActive] = useState("ongoing");

    return (
        <div className='flex flex-col min-h-screen bg-gray-200 font-sans justify-center'>
            
            {/* ---  Header --- */}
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

            {/* --- Original Content Wrapper --- */}
            <div className='px-8 py-4 bg-gray-200 min-h-screen'> {/* pb-24 ensures content isn't hidden by nav bar */}
                
                {/* Original Toggle Logic */}
                <div className="w-[50%] mx-auto bg-gray-400 rounded-2xl p-1 flex relative">
                    <div
                        className={`
                        absolute top-1 bottom-1 w-1/2 bg-white rounded-full
                        transition-all duration-300
                        ${active === "ongoing" ? "left-1" : "left-[49%]"}
                        `}
                    />

                    <button
                        onClick={() => setActive("ongoing")}
                        className={`relative z-10 w-1/2 py-2 text-sm font-medium
                        ${active === "ongoing" ? "text-black" : "text-white"}
                        `}
                    >
                        Ongoing
                    </button>

                    <button
                        onClick={() => setActive("completed")}
                        className={`relative z-10 w-1/2 py-2 text-sm font-medium
                        ${active === "completed" ? "text-black" : "text-white"}
                        `}
                    >
                        Completed
                    </button>
                </div>

                {/* Original Grid Logic */}
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 w-[75%] mx-auto px-4'>
                    <JobItem /><JobItem />
                    <JobItem /><JobItem />
                    <JobItem /><JobItem />
                    <JobItem /><JobItem />
                </div>
            </div>

            {/* --- Floating Navigation Bar --- */}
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
    )
}