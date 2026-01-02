
import { IoMdArrowRoundBack } from "react-icons/io";

const Navbar = () => {
    return (
        <nav className="bg-gray-800 shadow-md fixed w-full z-1 top-0 left-0">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

                <div className='text-white'>
                    <div className='absolute left-4 w-8 h-8 bg-white rounded-full flex items-center justify-center'>
                        <IoMdArrowRoundBack className='text-black hover:text-blue-600 font-mono' size={14}/>
                    </div>
                    <div>
                        <p>DELIVERY SERVICES</p>
                    </div>    
                </div>  
                <ul className='space-x-8 text-white flex justify-between items-center' >
                    <li><a href="#" className="hover:text-blue-600 font-mono"> Filter</a></li>
                    <li><a href="#" className="hover:text-blue-600 font-mono"> Search</a></li>
                </ul>
            </div>  
        </nav>
    )
}
export default Navbar