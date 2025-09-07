import React, { useState } from "react";
import { roomsDummyData } from "../../assets/assets";
import Title from "../../components/Title";

const ListRoom =()=>{
  
  const [rooms, setRooms]= useState(roomsDummyData)
  
    return(
        <div>
    <Title align='left' font='outfit' title='Room Listings'
     subtitle='Manage and monitor your listed rooms with details, pricing, and availability all in one place.'/>
     <p className='text-gray-500 mt-8'>All Rooms</p>
   
       <div className='w-full max-w-3xl text-left border border-gray-300 rounded-lg max-h-80 overflow-y-scroll mt-3'>
   
        <table className="w-full"></table>
      <thead className="bg-gray-50">
                <tr>
                    <th className='py-3 px-4 text-gray-800 font-medium'>Name</th>
                         <th className='max:sm:hidden py-3 px-4 text-gray-800 font-medium'>Facility</th>
                              <th className='py-3 px-4 text-gray-800 font-medium'>Price/Night</th>
                                   <th className=' text-center py-3 px-4 text-gray-800 font-medium'>Actions</th>
                </tr>
            </thead>
            <tbody className="text-sm">
                {
                    rooms.map((item,index)=>(
                        <tr key={index}>
                            <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>
                                {item.roomType}
                            </td>
                             <td className='py-3 px-4 text-gray-700 border-t border-gray-300 max-sm:hidden'>
                                {item.amenities.join(',')}
                            </td>
                             <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>
                                {item.pricePerNight}
                            </td>
                             <td className='py-3 px-4 text-center  border-t border-gray-300'>
                                <label htmlFor="" className='relative inline-flex items-center cursor-pointer text-gray-900 gap-3'>
                                    <input type="checkbox" className="sr-only peer" checked={item.isAvailable}/>
                                    <div className="w-12 h-7 bg-slate-300 rounded-full peer peer-checked:bg-blue-600 transition-colors duration-200"></div>
                                      <span className="dot absolute left-1 top-1 w-5 h-5 bg-white rounded-full transition-transform duration-200
                                     ease-in-out peer-checked:translate-x-5">
                                    </span>
                                </label>
                            </td>
                        </tr>
                    ))


                }

            </tbody>
        </div>
        </div>
    )
}
export default ListRoom