import React, { useState } from 'react'
import ReviewItem from './ReviewItem'
import { IoChevronBackCircleOutline } from "react-icons/io5";

export default function ReviewList() {
  const [activeFilter ,setActiveFilter] =useState("ALL")
  const review =[
    {id: 1, name: "Heather S. McMullen",comment: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quidem suscipit optio asperiores saepe atque, rerum adipisci reprehenderit officia!",rating:4.2},
    {id: 1, name: "Ruby S. McMullen",comment: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quidem suscipit optio asperiores saepe atque, rerum adipisci reprehenderit officia!",rating:4.3},
    {id: 1, name: "Millie Bobby Brown",comment: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quidem suscipit optio asperiores saepe atque, rerum adipisci reprehenderit officia!",rating:3.2},
    {id: 1, name: "Heather S. McMullen",comment: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quidem suscipit optio asperiores saepe atque, rerum adipisci reprehenderit officia!",rating:4.0},
    {id: 1, name: "Heather S. McMullen",comment: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quidem suscipit optio asperiores saepe atque, rerum adipisci reprehenderit officia!",rating:2.8}
  ]

   const filteredReview = review.filter(item =>{
    if(activeFilter === "EXCELLENT"){
      return item.rating >= 4.0
    }else if(activeFilter === "GOOD"){
      return item.rating >=3.5 && item.rating <= 4.0
    }else if( activeFilter === "AVERAGE"){
      return item.rating >= 3.0 && item.rating <=3.5
    }else if( activeFilter === "BELOW AVERAGE"){
      return item.rating >= 2.5 && item.rating <=3.0
   }else{ return true}
  })

 

  
  return (    
    <div className='bg-gray-300 min-h-screen flex flex-col font-sans'>
      <div className="bg-[#1a1c24] text-white p-4 pt-4 flex items-center gap-4">
        <button className="border-gray-500 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">
          <IoChevronBackCircleOutline size={25}/>
        </button>
        <h1 className="text-md font-bold tracking-widest uppercase">Review</h1>
      </div>
        {/* -----------Rating Summary---------- */}
        <div className='text-center'> 
        <h1 className='font-bold text-2xl'>4.8</h1>
      <span>⭐⭐⭐⭐⭐</span>
      <p className='text-sm'>Based on 448 Review</p>
       </div>
      {/* -------------Filter tab---------------- */}
       <div>
       <FilterTab setActiveFilter={setActiveFilter}/>
      </div>
      {/* ----------------Scrollable ReviewItems-------- */}
      <div className='mt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
      {filteredReview.map(review => (
      <ReviewItem 
      key={review.id} 
      name={review.name} 
      comments={review.comment} 
      rating={review.rating}/>
      ))}
      </div>
      {/* -----------------Write Review Button------------- */}
      <div className=' flex justify-center '>
        <button className='fixed bottom-4 left-1/2 -translate-x-1/2 bg-gray-900 hover:bg-gray-800 py-2 rounded-full text-white w-[calc(100%-4rem)]'>Write A Review</button>
      </div>
    </div>
  )
}


const FilterTab=({setActiveFilter})=>{
  const filter =[
    { label: "All", value: "ALL" },
    { label: "Excellent", value: "EXCELLENT" },
    { label: "Good", value: "GOOD" },
    { label: "Average", value: "AVERAGE" },
    { label: "Below Average", value: "BELOW AVERAGE" },
    
  ];
  return (
    <div className='flex justify-between mt-3 overflow-x-auto whitespace-nowrap scrollbar-hide'>
        {filter.map(f => (
            <button 
            key={f.value}
            onClick={()=>setActiveFilter(f.value)}
            className='px-4 py-2 bg-white rounded-full m-2 shrink-0 shadow-md text-sm cursor-pointer'>
             {f.label}
            </button>
        ))}
        
    </div>
  )
}