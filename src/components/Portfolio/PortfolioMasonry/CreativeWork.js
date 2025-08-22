// components/CreativeWork.js
'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import styles from './CreativeWork.module.css';

// === Data for all the work items ===
const workItems = [
  { imageSrc: '/images/Testimonial/testimonial1.jpg', title: 'Prime Insights', tags: ['Website Design'] },
  { imageSrc: '/images/Portfolio/portfolio1.jpg', title: 'Brand Identity', tags: ['Branding', 'Mockup'] },
  { imageSrc: '/images/AboutMe/award2.jpg', title: 'Modern Web UI', tags: ['UI/UX Design'] },
  { imageSrc: '/images/AboutMe/aboutme2.jpg', title: 'Business Card', tags: ['Printing'] },
  { imageSrc: '/images/Feature/feature2.jpg', title: 'Stationery', tags: ['Corporate', 'Branding'] },
  { imageSrc: '/images/Portfolio/portfolio3.jpg', title: 'Identity Mockup', tags: ['Branding'] },
  { imageSrc: '/images/AboutMe/aboutme1.jpg', title: 'Web UI Kit', tags: ['Design System'] },
];


// === Reusable Component for each Portfolio Item ===
function WorkItem({ imageSrc, title, tags, size }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef(null);

  // CHANGE: Heights ko mobile aur desktop ke liye alag alag kar diya gaya hai
  let heightClass = '';
  if (size === 'large') {
    heightClass = 'h-[80vh] md:h-[160vh]'; // Mobile: 80vh, Desktop: 160vh
  } else if (size === 'medium') {
    heightClass = 'h-[90vh] md:h-[150vh]'; // Mobile: 90vh, Desktop: 150vh
  } else { // 'small'
    heightClass = 'h-[60vh] md:h-[80vh]';   // Mobile: 60vh, Desktop: 80vh
  }

  const handleMouseMove = (e) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    }
  };

  return (
    <div 
      ref={containerRef}
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      onMouseMove={handleMouseMove}
      className={`relative overflow-hidden ${size === 'large' ? '' : 'rounded-2xl'}`}
    >
      <div className={`relative w-full ${heightClass}`}>
        <Image 
          src={imageSrc} 
          alt={title} 
          fill 
          className="object-cover" 
          sizes="100vw" 
        />
      </div>

      {/* --- Hover Box --- */}
      {/* CHANGE: Hover box ko mobile par hide kar diya gaya hai (hidden md:block) */}
      <div
        className={`hidden md:block absolute bg-white p-5 rounded-lg shadow-xl pointer-events-none transition-opacity duration-200 border border-gray-200 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        style={{
          top: 0,
          left: 0,
          transform: `translate(${mousePos.x + 20}px, ${mousePos.y + 20}px)`,
        }}
      >
        <h3 className="font-bold text-lg text-black">{title}</h3>
        <p className="text-gray-600">{tags.join(', ')}</p>
      </div>
    </div>
  );
}


// === Main Component ===
export default function CreativeWork() {
  return (
    // CHANGE: Section ki top padding mobile ke liye kam kar di gayi hai (pt-20)
    <section className="w-full bg-[#f8f8f8] pt-20 md:pt-32 pb-12">
      <div className="container mx-auto max-w-7xl px-6 lg:px-8">
        {/* CHANGE: Header ki spacing aur text sizes ko mobile ke liye adjust kiya gaya hai */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-12 md:mb-24 py-4">
          <div>
              <h1 className={`${styles.textOutlined} text-6xl md:text-9xl font-black tracking-wide leading-none`}>
                  PORTFOLIO
              </h1>
              <div className="flex items-end -mt-3 md:-mt-8">
                  <h2 className={`${styles.textMasonry} text-4xl md:text-8xl font-black tracking-tight`}>
                      MASONRY
                  </h2>
                  <div className="flex flex-col ml-3 md:ml-4 mb-1 md:mb-2">
                      <p className="text-black text-base md:text-xl font-bold leading-tight">FEATURED</p>
                      <p className="text-black text-base md:text-xl font-bold leading-tight">WORK</p>
                  </div>
              </div>
          </div>
          <div className="self-start md:self-end">
              <p className="text-gray-600 text-sm">Home / Portfolio Masonry</p>
          </div>
        </header>
      </div>
      
      {/* --- IMAGES LAYOUT START --- */}
      <div className="w-full space-y-8 md:space-y-12">
        <WorkItem {...workItems[0]} size="large" />

        <div className="w-full px-6 lg:px-8 space-y-8 md:space-y-12">
          <div className="flex justify-start">
            {/* Mobile par yeh 'w-full' hi rahega */}
            <div className="w-full md:w-1/2">
              <WorkItem {...workItems[1]} size="small" />
            </div>
          </div>
          <div className="flex justify-start">
            <div className="w-full md:w-1/2">
              <WorkItem {...workItems[2]} size="small" />
            </div>
          </div>
        </div>

        <WorkItem {...workItems[3]} size="large" />
        
        <div className="w-full px-6 lg:px-8 space-y-8 md:space-y-12">
          <div className="flex justify-start">
            {/* CHANGE: Typo theek kiya gaya (md:w-1.2 se md:w-1/2) */}
            <div className="w-full md:w-1/2">
              <WorkItem {...workItems[4]} size="medium" />
            </div>
          </div>
          <div className="flex justify-start">
            <div className="w-full md:w-1/2">
              <WorkItem {...workItems[5]} size="small" />
            </div>
          </div>
          <div className="flex justify-start">
            <div className="w-full md:w-1/2">
              <WorkItem {...workItems[6]} size="small" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}