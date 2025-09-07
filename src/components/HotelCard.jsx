import React from "react";
import { Link } from "react-router-dom"
import { assets } from "../assets/assets"


const HotelCard = ({room,index}) => {
    return(
        <Link to ={'/rooms/'+ room._id} onClick={()=> scrollTo(0,0)} key={room._id}className="relative max-w-70 w-full
            rounded-xl overflow-hidden bg-white text-gray-400 shadow-[0px_4px_4px_rgba(0,0,0,0.05)]">
            <img src={room.images[0]} alt=""  />
             { index %2 === 0 && <p className="px-4 py-1 absolute top-2
               left-2 text-xs bg-amber-300 ">Best seller</p>}
              <div className="p-4 pt-5">
                <div className="flex items-center justify-between ">
                <p className="font-playfair text-xl font-medium text-gray-800">
                    {room.hotel.name}</p>
                <div className="flex items-center gap-1">
                    <img src={assets.starIconFilled} alt="star icon"/>4.5
                </div>
              </div>
              <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
              <img src={assets.locationIcon} alt="location icon" /> 
              <span>{room.hotel.address}</span>
              </div>
              <div className="flex items-center justify-between mt-2">
                <p><span className="text-xl text-grey-800">$200{room.price?.PerNight} </span>/night</p>
                <button className="px-4 py-2 text-sm font-medium border border-grey-300 rounded hover:bg-gray-50 transition-all cursor-pointer">
                    Book Now</button>
              </div>
              </div>
        </Link>
    )
}

export default HotelCard;
