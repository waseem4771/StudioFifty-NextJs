// File: src/components/Contact/ContactSection.js

import React from 'react';

// Arrow icon jo "GET DIRECTIONS" ke sath hai
const ArrowIcon = () => (
  <svg 
    className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" 
    fill="none" 
    stroke="currentColor" 
    viewBox="0 0 24 24" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
  </svg>
);

const ContactSection = () => {
  return (
    <div className="bg-gray-300 text-black p-8 sm:p-16 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Section: Heading aur Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left Side: Text Content */}
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-none">
              WE WOULD TO LOVE<br />
              TO HEAR FROM YOU
            </h1>
            <p className="mt-6 text-gray-700 max-w-md">
              Aliquam lorem ante, dapibus in, viverra quis, feugiat phasellus accumsan tincidunt erat et convallis risus ullamcorper euoled vehicula massa a massa cursus bibendum leovel.
            </p>
            <a href="#" className="group mt-8 inline-flex items-center font-semibold text-sm tracking-widest uppercase">
              Get Directions
              <ArrowIcon />
            </a>
          </div>

          {/* Right Side: Form */}
          <div className="w-full">
            <form className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {/* Name Input */}
                <div>
                  <input 
                    type="text" 
                    placeholder="Name"
                    className="w-full bg-transparent border-b border-black outline-none py-3 text-sm focus:border-gray-600 transition"
                  />
                </div>
                {/* Email Input */}
                <div>
                  <input 
                    type="email" 
                    placeholder="Email"
                    className="w-full bg-transparent border-b border-black outline-none py-3 text-sm focus:border-gray-600 transition"
                  />
                </div>
              </div>
              
              {/* Message Input */}
              <div>
                <textarea 
                  placeholder="Message" 
                  rows="4"
                  className="w-full bg-transparent border-b border-black outline-none py-3 text-sm focus:border-gray-600 transition resize-none"
                ></textarea>
              </div>

              {/* Submit Button */}
              <div className="text-left">
                <button 
                  type="submit"
                  className="px-8 py-3 border-2 border-black rounded-full font-semibold text-sm tracking-widest uppercase hover:bg-black hover:text-white transition-colors focus:outline-none"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Section: Addresses */}
        <div className="mt-24 border-t border-gray-400 pt-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-sm">
            
            {/* New York */}
            <div className="space-y-2">
              <h3 className="font-bold text-lg">New York</h3>
              <p className="text-gray-700">123 Fifth Avenue, New York</p>
              <p className="text-gray-700">+1 212-555-1234</p>
              <a href="mailto:example@email.com" className="text-gray-700 hover:text-black">example@email.com</a>
            </div>

            {/* Chicago */}
            <div className="space-y-2">
              <h3 className="font-bold text-lg">Chicago</h3>
              <p className="text-gray-700">456 Michigan Avenue, Chicago</p>
              <p className="text-gray-700">+1 312-555-5678</p>
              <a href="mailto:example@email.com" className="text-gray-700 hover:text-black">example@email.com</a>
            </div>

            {/* Stockholm */}
            <div className="space-y-2">
              <h3 className="font-bold text-lg">Stockholm</h3>
              <p className="text-gray-700">789 Storgatan, Stockholm</p>
              <p className="text-gray-700">+46 8-555-9012</p>
              <a href="mailto:example@email.com" className="text-gray-700 hover:text-black">example@email.com</a>
            </div>

            {/* Moscow */}
            <div className="space-y-2">
              <h3 className="font-bold text-lg">Moscow</h3>
              <p className="text-gray-700">101 Tverskaya Street, Moscow</p>
              <p className="text-gray-700">+7 495-555-3456</p>
              <a href="mailto:example@email.com" className="text-gray-700 hover:text-black">example@email.com</a>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;