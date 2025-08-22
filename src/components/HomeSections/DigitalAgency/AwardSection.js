'use client'
import React from 'react';
import Image from 'next/image';
// CSS Module ko import karein
import styles from './AwardSection.module.css';

// Yeh ek chota component hai jo ghoomne wala Award Badge banata hai
const AwardBadge = () => {
  return (
    // Responsive badge size
    <div className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-80 lg:h-80">
      <Image
        src="/images/AboutUs/about4.jpg" // Apni image ka path yahan daalein
        alt="Creative design award"
        fill
        className="object-cover rounded-full"
      />
      
      {/* Responsive SVG container */}
      <div className={`absolute -inset-3 sm:-inset-4 lg:-inset-6 ${styles.spinSlow}`}>
        <svg viewBox="0 0 150 150">
          <defs>
            <path 
              id="circleTextPath" 
              d="M 75, 75 m -65, 0 a 65,65 0 1,1 130,0 a 65,65 0 1,1 -130,0"
            />
          </defs>
          {/* Font size ko naye text ke liye adjust kiya gaya hai */}
          <text fill="black" fontSize="6.5" letterSpacing="0.5" fontWeight="bold" dy="-2">
            <textPath xlinkHref="#circleTextPath">
              {/* <-- YAHAN TEXT MEIN AUR IZAAFA KIYA GAYA HAI --> */}
              • AWARD BEST CREATIVE DESIGN • AWARD 2024 • HONORED FOR THE BEST WORK • JOIN OUR COMMUNITY NOW • EXPLORE MORE •
            </textPath>
          </text>
        </svg>
      </div>
    </div>
  );
};

// Main Section Component
const AwardSection = () => {
  return (
    // <-- YAHAN TABDEELI KI GAYI HAI: 'overflow-hidden' class add ki gayi hai -->
    <section className="bg-[#f0f0f0] text-black py-12 md:py-16 lg:py-24 px-4 sm:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* === Left Column: Text Content === */}
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-wide leading-tight">
              Honored for the best<br/>
              Creative Work
            </h2>
            
            <div className="mt-12">
              <h3 className="text-xl font-bold mb-6">
                About Award
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-gray-700">
                <p>
                  Curabitur id erat variu bibe justo solliciudin aliquet antlacinia urna suscipit fringilla purus non consequat lorem ipsum velit.
                </p>
                <p>
                  Vestibulum vitae nulla auctor sagittis deturpis fermentum gravida quam. Ined auctor reodio venenatis euismod libero nec.
                </p>
              </div>
            </div>
          </div>

          {/* === Right Column: Award Badge === */}
          <div className="flex items-center justify-center lg:justify-end">
            <AwardBadge />
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default AwardSection;