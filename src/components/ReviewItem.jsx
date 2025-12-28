import { Heart } from 'lucide-react'
import React, { useState } from 'react'

export default function ReviewItem({id,name,comments,rating}) {
    const [like,setLike] = useState(false)
  return (
   
      <div className="bg-white rounded-xl  p-4 w-full  mt-3">
         {/*--------------header (avator, name, review)-------------  */}
         <div className='flex justify-between 'key={id}>
            <div className=' flex  ' >
                <div className='bg-black h-10 w-10 rounded-full'></div>
                <p className='font-semibold px-3'>{name}</p>
            </div>
           <div className="bg-blue-200 border-blue-500 border-2 h-5 w-12 flex items-center justify-center rounded-full">
             <span className="text-xs">⭐{rating}</span>
            </div>
         </div>

         {/* ---------------paragraph----------- */}
         <p className='text-xs ml-13 mr-5'>{comments}</p>

         {/* --------------like button--------------- */}
         <div className='flex gap-10 ml-13 mr-5 my-2'>
            <div className='flex gap-2'>
            <span className='cursor-pointer' onClick={()=>setLike(!like)}>
                <Heart size={20} 
                className={like ? "text-red-600" : "text-gray-600"}
               fill={like ? "currentColor" : "none"}
                />
                </span>
            <span className='text-xs font-semibold'>678</span>
            </div> 
            <span className='text-xs font-semibold'>2 weeks ago</span>
         </div>
      </div>
   
  )
}