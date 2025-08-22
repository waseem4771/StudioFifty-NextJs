// components/CreativeWork.js
'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';

// === Data for all the work items ===   
const workItems = [
  { imageSrc: '/images/AboutMe/aboutme2.jpg', title: 'Prime Insights', tags: ['Website Design'] },
  { imageSrc: '/images/Portfolio/portfolio1.jpg', title: 'Brand Identity', tags: ['Branding', 'Mockup'] },
  { imageSrc: '/images/AboutMe/award2.jpg', title: 'Modern Web UI', tags: ['UI/UX Design'] },
  { imageSrc: '/images/Thumbnail/thumbnail1.jpg', title: 'Business Card', tags: ['Printing'] },
];


// === Reusable Component for each Portfolio Item ===
function WorkItem({ imageSrc, title, tags, size }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef(null);

  let heightClass = '';
  // NOTE: Ab sirf 'small' size istemaal ho raha hai
  if (size === 'small') {
    // CHANGE: Chhoti images ka size aur barra kar diya gaya hai
    heightClass = 'h-[80vh] md:h-[100vh]'; // Pehle: h-[70vh] md:h-[90vh]
  } else {
    // Fallback height
    heightClass = 'h-[80vh] md:h-[100vh]';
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
      className="relative overflow-hidden rounded-2xl"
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
    <section className="w-full bg-[#f8f8f8] pt-12">

      {/* --- IMAGES LAYOUT START --- */}
      {/* CHANGE: Layout ko 4 small items ke liye simplify kar diya gaya hai */}
      <div className="w-full px-6 lg:px-8 space-y-8 md:space-y-12">

        <div className="flex justify-start">
          <div className="w-full md:w-1/2">
            <WorkItem {...workItems[0]} size="small" />
          </div>
        </div>

        <div className="flex justify-start">
          <div className="w-full md:w-1/2">
            <WorkItem {...workItems[1]} size="small" />
          </div>
        </div>

        <div className="flex justify-start">
          <div className="w-full md:w-1/2">
            <WorkItem {...workItems[2]} size="small" />
          </div>
        </div>

        <div className="flex justify-start">
          <div className="w-full md:w-1/2">
            <WorkItem {...workItems[3]} size="small" />
          </div>
        </div>

      </div>
    </section>
  );
}