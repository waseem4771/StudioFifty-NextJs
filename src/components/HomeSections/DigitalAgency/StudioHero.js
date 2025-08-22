'use client'
import React from 'react';
import Image from 'next/image';
// CSS Module ko import karein
import styles from './StudioHero.module.css';

// Yeh ek chota component hai jo circular text wala SVG banata hai
// Is mein 'className' prop add kiya gaya hai taake size control kar sakein
const GetStartedButton = ({ className }) => {
  return (
    <svg 
      viewBox="0 0 150 150" 
      className={`${styles.spinFast} cursor-pointer ${className}`} // className yahan istemal ho raha hai
    >
      <defs>
        <path 
          id="circlePath" 
          d="M 75, 75 m -60, 0 a 60,60 0 1,1 120,0 a 60,60 0 1,1 -120,0"
        />
      </defs>
      <text fill="white" fontSize="12" letterSpacing="1.5"> 
        <textPath xlinkHref="#circlePath">
          • GET STARTED NOW • CREATE YOUR DESIGN • JOIN US TODAY
        </textPath>
      </text>
      <g transform="translate(75, 75) scale(1.5)">
        <path d="M -5 -8 L 5 0 L -5 8 L -2 0 Z" fill="white" transform="rotate(45)"/>
      </g>
    </svg>
  );
};

// Main Hero Component
const StudioHero = () => {
  return (
    <>
      <div className="h-8 bg-white" />

      {/* Padding mobile ke liye kam aur desktop ke liye zyada ki gayi hai */}
      <section className="bg-white px-4 md:px-8 pt-0">
        <div className="max-w-screen-xl mx-auto">
          
          <div className="mb-12 md:mb-16 text-center lg:text-left"> {/* Mobile par text center align kiya hai */}
            {/* "WELCOME TO" text ka size mobile ke liye adjust kiya hai */}
            <p className="text-lg md:text-2xl text-gray-400 font-medium tracking-widest">
              WELCOME TO
            </p>
            {/* Main heading ka size mobile ke liye adjust kiya hai */}
            <h1 className="text-5xl sm:text-7xl lg:text-9xl font-bold tracking-tighter -mt-1 sm:-mt-3">
              <span className={styles.textStroke}>STUDIO</span>
              <span className="text-black">FIFTY</span>
            </h1>
          </div>

          {/* Grid ko stretch items ke liye update kiya hai */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            
            {/* Image container ko mobile par munasib height di hai */}
            <div className="h-[70vh] lg:h-auto">
              <Image 
                src="/images/Hero/hero1.jpg" // Apni image ka path yahan daalein
                alt="Fashion model against a colorful background" 
                width={800}
                height={1000}
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>

            {/* Black box ki padding mobile ke liye kam ki hai */}
            <div className="bg-black text-white p-8 md:p-16 lg:p-20 flex flex-col justify-between relative overflow-hidden rounded-2xl">
              
              <div className="absolute -bottom-20 -left-20 opacity-10">
                <svg width="400" height="400" viewBox="0 0 200 200">
                  <path d="M 0 100 C 50 50, 150 150, 200 100" stroke="white" fill="transparent" strokeWidth="1"/>
                  <path d="M 0 110 C 50 60, 150 160, 200 110" stroke="white" fill="transparent" strokeWidth="1"/>
                  <path d="M 0 120 C 50 70, 150 170, 200 120" stroke="white" fill="transparent" strokeWidth="1"/>
                </svg>
              </div>
              
              <div>
                {/* Text ka size mobile ke liye adjust kiya hai */}
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-wide">
                  FIND YOUR<br/>
                  PERFECT<br/>
                  DESIGN<br/>
                  TODAY
                </h2>
              </div>
              
              <div className="self-start relative z-10 mt-8">
                {/* Button ka size mobile ke liye chota aur desktop ke liye bara kiya hai */}
                <GetStartedButton className="w-32 h-32 lg:w-36 lg:h-36" />
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default StudioHero;