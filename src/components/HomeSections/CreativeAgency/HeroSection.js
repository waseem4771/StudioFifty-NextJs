


import React from 'react';
import Image from 'next/image';
import styles from './HeroSection.module.css';

// Play button ka icon
const PlayIcon = () => (
  // Icon ka size bhi responsive hai
  <svg className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
    <path d="M8 5v14l11-7z" />
  </svg>
);

const HeroSection = () => {
  return (
    // === YAHAN BADLAAV KIYA GAYA HAI ===
    // Neeche ki padding (pb-10 sm:pb-12) ko HATA diya gaya hai
    <section className="bg-white pt-16 sm:pt-24 px-4 sm:px-6 md:px-8">
      <div className="max-w-7xl mx-auto text-center">
        
        {/* Heading ko mobile ke liye chhota kiya gaya hai */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.9]">
          {/* Mobile par heading ke words neeche aa jayenge (stack ho jayenge) */}
          <span className="flex flex-col sm:flex-row items-center justify-center gap-x-2 sm:gap-x-4">
            <span className={styles.textStroke}>We Are Next Gen</span>
            <span className="text-black">Creative</span>
          </span>
          <span className="block text-black mt-1 sm:mt-2">Agency</span>
        </h1>

        {/* Image aur overlapping content ke container ka margin mobile ke liye kam kiya gaya hai */}
        <div className="relative mt-20 sm:mt-24 md:mt-32">
          
          {/* Image container ko mobile ke liye alag aspect ratio diya gaya hai */}
          <div className="relative w-[105%] left-1/2 -translate-x-1/2 overflow-hidden rounded-[2.5rem] shadow-2xl aspect-[16/10] sm:aspect-[2/1] md:aspect-[21/10]">
            <Image 
              src="/images/AboutMe/aboutme2.jpg" 
              alt="Colorful abstract mural on a street wall" 
              layout="fill"
              objectFit="cover"
              priority
            />
            {/* White Cutout Shape ko bhi responsive banaya gaya hai */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-[45%] w-32 h-16 sm:w-48 sm:h-24 bg-white rounded-b-full"></div>
          </div>

          {/* Overlapping Content: Text aur Button */}
          <div className="absolute bottom-[97%] left-1/2 -translate-x-1/2 w-full flex justify-center items-end">
            
            {/* Left Text */}
            <div className="w-1/2 text-right pr-3 sm:pr-6">
              {/* Text size aur position ko mobile ke liye adjust kiya gaya hai */}
              <p className="font-bold text-sm sm:text-base transform -translate-y-6 sm:-translate-y-8 md:-translate-y-10">Since 2005</p>
            </div>
            
            {/* Play Button ko mobile ke liye chhota kiya gaya hai */}
            <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 bg-black rounded-full flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform duration-300 z-10 mx-2 sm:mx-4 translate-y-2 sm:translate-y-3">
              <PlayIcon />
            </div>
            
            {/* Right Text */}
            <div className="w-1/2 text-left pl-3 sm:pl-6">
              {/* Text size aur position ko mobile ke liye adjust kiya gaya hai */}
              <p className="font-bold text-sm sm:text-base transform -translate-y-6 sm:-translate-y-8 md:-translate-y-10">A+ Rating</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;