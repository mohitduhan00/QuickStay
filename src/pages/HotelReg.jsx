import React, { useState } from "react";
import { assets } from "../assets/assets";

const cities = ["Delhi", "Mumbai", "Bangalore", "Chennai", "Kolkata"];

const HotelReg = () => {
  // state to toggle modal
  const [open, setOpen] = useState(true);

  if (!open) return null; // if closed, don't render anything

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
      <form className="flex flex-col md:flex-row bg-white rounded-xl w-[95%] max-w-3xl shadow-lg overflow-hidden">
        {/* Left Side Image */}
        <img
          src={assets.regImage}
          alt="reg-image"
          className="hidden md:block md:w-1/2 object-cover"
        />

        {/* Right Side Form */}
        <div className="relative flex flex-col items-center w-full md:w-1/2 p-6 md:p-10">
          {/* Close Button */}
          <img
            src={assets.closeIcon}
            alt="close-icon"
            className="absolute top-4 right-4 h-5 w-5 cursor-pointer"
            onClick={() => setOpen(false)}   // close form on click
          />

          <p className="text-2xl font-semibold mt-6">Register Your Hotel</p>

          {/* Hotel Name */}
          <div className="w-full mt-4">
            <label htmlFor="name" className="font-medium text-gray-500">
              Hotel Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="Type here"
              className="border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 font-light"
              required
            />
          </div>

          {/* Contact */}
          <div className="w-full mt-4">
            <label htmlFor="contact" className="font-medium text-gray-500">
              Phone
            </label>
            <input
              id="contact"
              type="text"
              placeholder="Type here"
              className="border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 font-light"
              required
            />
          </div>

          {/* Address */}
          <div className="w-full mt-4">
            <label htmlFor="address" className="font-medium text-gray-500">
              Address
            </label>
            <input
              id="address"
              type="text"
              placeholder="Type here"
              className="border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 font-light"
              required
            />
          </div>

          {/* Select City Dropdown */}
          <div className="w-full mt-4">
            <label htmlFor="city" className="font-medium text-gray-500">
              City
            </label>
            <select
              id="city"
              className="border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 font-light"
              required
            >
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          {/* Register Button */}
          <button className="bg-indigo-500 hover:bg-indigo-600 transition-all text-white px-6 py-2 rounded cursor-pointer mt-6 w-full md:w-auto">
            Register
          </button>
        </div>
      </form>
    </div>
  );
};

export default HotelReg;
