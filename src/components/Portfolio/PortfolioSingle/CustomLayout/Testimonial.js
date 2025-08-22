// components/Testimonial.js

import React from 'react';
import Image from 'next/image';

// Star Icon component taaki hum ise baar baar istemaal kar sakein
const StarIcon = ({ filled }) => (
  <svg
    // Agar 'filled' hai to text-white, nahi to text-gray-600 color hoga
    className={`w-5 h-5 ${filled ? 'text-white' : 'text-gray-600'}`}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
  >
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);


export default function Testimonial() {
  // Yahan rating set karein (5 mein se). Image ke hisaab se 4 hai.
  const rating = 4;

  return (
    <section className="bg-black text-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        {/* Main Grid: Mobile par 1 column, Desktop par 3 column ka layout */}
        {/* Step 1: Gap ko 20 se 28 kar diya gaya hai */}
        <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-12 md:gap-28">
          
          {/* Left Column: Image */}
          {/* Mobile par center, desktop par right align */}
          <div className="flex justify-center md:justify-end">
            {/* Step 2: Image ka size aur bada kiya gaya hai (w-64 h-64 aur md:w-80 md:h-80) */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden">
              <Image
                // Apni image ka path yahan dein
                src="/images/Testimonial/testimonial1.jpg" 
                alt="Jessica Rose"
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Column: Text Content (desktop par 2 column ki jagah lega) */}
          <div className="md:col-span-2 text-center md:text-left">
            <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
              Review from our client<br />for this project
            </h2>

            {/* Star Rating */}
            {/* Mobile par center, desktop par left align */}
            <div className="flex mt-6 justify-center md:justify-start">
              {Array.from({ length: 5 }).map((_, index) => (
                <StarIcon key={index} filled={index < rating} />
              ))}
            </div>

            <p className="mt-6 text-gray-300 max-w-2xl mx-auto md:mx-0 leading-relaxed">
              Choosing this agency for our project was one of the best decisions we made. Their professionalism, creativity, and attention to detail were exemplary throughout the entire process. The end result was a stunning masterpiece that perfectly captured our brand identity. We couldn&apos;t be happier
            </p>

            <p className="mt-8 text-xl font-semibold">
              Jessica Rose
            </p>

          </div>
        </div>
      </div>
    </section>
  );
}