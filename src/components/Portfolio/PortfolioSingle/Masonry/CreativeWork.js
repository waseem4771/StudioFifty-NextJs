// components/CreativeWork.js
'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
// import styles from './CreativeWork.module.css'; // Iski zaroorat nahi

// === Data for all the work items ===
const workItems = [
  { imageSrc: '/images/Thumbnail/thumbnail1.jpg', title: 'Prime Insights', tags: ['Website Design'] },
  { imageSrc: '/images/Portfolio/portfolio1.jpg', title: 'Brand Identity', tags: ['Branding', 'Mockup'] },
  { imageSrc: '/images/AboutMe/award2.jpg', title: 'Modern Web UI', tags: ['UI/UX Design'] },
  { imageSrc: '/images/AboutMe/aboutme2.jpg', title: 'Business Card', tags: ['Printing'] },
];


// === Reusable Component for each Portfolio Item ===
function WorkItem({ imageSrc, title, tags, size }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef(null);

  let heightClass = '';
  if (size === 'large') {
    heightClass = 'h-[70vh] md:h-[120vh]';
  } else if (size === 'medium') {
    heightClass = 'h-[90vh] md:h-[150vh]';
  } else { // 'small'
    heightClass = 'h-[70vh] md:h-[90vh]';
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
    // CHANGE: Neeche ki padding (py-12 se pt-12 karke) hata di gayi hai
    <section className="w-full bg-[#f8f8f8] pt-12">

      {/* --- IMAGES LAYOUT START --- */}
      <div className="w-full space-y-8 md:space-y-12">

        <div className="w-full px-6 lg:px-8">
          <WorkItem {...workItems[0]} size="large" />
        </div>

        <div className="w-full px-6 lg:px-8 space-y-8 md:space-y-12">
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
        </div>

        <div className="w-full px-6 lg:px-8">
          <WorkItem {...workItems[3]} size="large" />
        </div>

      </div>
    </section>
  );
}