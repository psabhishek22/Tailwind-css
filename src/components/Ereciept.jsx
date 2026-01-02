import React, { useState } from 'react' // Added useState
import barcode from "../assets/barcode.png"
import bill from "../assets/bill.png"
import { IoChevronBackCircleOutline } from "react-icons/io5";
import { SlOptionsVertical } from "react-icons/sl";
import { Share2, Download, Printer } from "lucide-react";

export default function Ereciept() {
  // --- New State for Dropdown ---
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative"> {/* Added relative to contain absolute dropdown */}
      
      {/* Header Section */}
      <div className="bg-gray-800 text-white p-4 pt-4 flex justify-between items-center shrink-0 relative">
        <button className="text-white hover:opacity-80 transition-opacity">
          <IoChevronBackCircleOutline size={25}/>
        </button>
        <h1 className="text-ms font-bold tracking-widest uppercase absolute left-15">Ereciept</h1>
        
        {/* Updated Options Button with Click Handler */}
        <div className="relative">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="flex gap-4 focus:outline-none"
          >
            <SlOptionsVertical size={24} className="cursor-pointer" />
          </button>

          {/* --- Integrated Dropdown Feature --- */}
          {isOpen && (
            <div className="absolute right-0 top-10 z-50">
              <HeaderDropDown />
            </div>
          )}
        </div>
      </div>
      
      {/* Content Section */}
      <div className='p-10' onClick={() => setIsOpen(false)}> {/* Close dropdown when clicking content */}
        {/* Barcode image */}
        <div className='flex justify-center mb-2'>
          <img src={bill} alt="receipt icon" className='w-40 h-20 object-contain'/>
        </div>
        <div className='flex justify-center'>
          <img src={barcode} alt="receipt icon" className='w-40 h-30 object-contain'/>
        </div>

        {/* Info part */}
        <div className='mt-5'>
          <InfoRow field={"Name"} field_name={`Scott R.Shoemoke`}/> 
          <InfoRow field={"Email ID"} field_name={`shoemaker.redial@gmail.com`}/>
          <InfoRow field={"Course"} field_name={`3D Character illustraction Cre...`}/>
          <InfoRow field={"Category"} field_name={`Web Development`}/>
        </div>

        {/* Transaction info */}
        <div className='mt-10'>
          <InfoRow field={"Transaction ID"} field_name={`SK345680976`}/> 
          <InfoRow field={"Price"} field_name={`$55.00`}/> 
          <InfoRow field={"Date"} field_name={`Nov 20,2023 / 15:45`}/> 
          
          <div className="flex justify-between mb-4 w-[50%] mx-auto px-4">
            <span className="font-semibold text-md">status</span> 
            <span className="text-black text-md">
              <button className='bg-green-800 px-4 py-0.5 text-white'>Paid</button>
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

// --- Your Existing Components Kept Intact ---

function HeaderDropDown() {
  return (
    <div className="mt-2 w-40 bg-gray-200 rounded-xl shadow-lg border border-gray-300 overflow-hidden">
      <DropdownItem icon={<Share2 size={18} />} label="Share" />
      <DropdownItem icon={<Download size={18} />} label="Download" />
      <DropdownItem icon={<Printer size={18} />} label="Print" />
    </div>
  );
}

const DropdownItem = ({ icon, label }) => {
  return (
    <button className="flex justify-end items-center gap-3 w-full px-4 py-2 text-sm hover:bg-gray-300 transition-colors text-gray-700">
      {label} 
      {icon}
    </button>
  );
};

const InfoRow = ({field, field_name}) => {
  return (
    <div className="flex justify-between text-center items-center mb-6 w-[50%] mx-auto px-4">
      <span className="font-semibold text-md">{field}</span>
      <span className="text-black text-md">{field_name}</span>
    </div>
  )
}