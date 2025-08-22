


// components/CreativeWork.js
'use client';

import { useState } from 'react';
import Image from 'next/image';
// CSS Module ko import kiya gaya hai
import styles from './CreativeWork.module.css';

// === Data for all the work items ===
const workItems = [
  { imageSrc: '/images/Portfolio/portfolio5.jpg', title: 'Prime Insights', tags: ['Design', 'Printing'] },
  { imageSrc: '/images/Portfolio/portfolio3.jpg', title: 'Brand Identity Mockup', tags: ['Branding'] },
  { imageSrc: '/images/Portfolio/portfolio4.jpg', title: 'Modern Web UI', tags: ['Design'] },
  { imageSrc: '/images/Portfolio/portfolio2.jpg', title: 'Business Card Print', tags: ['Printing', 'Branding'] },
  { imageSrc: '/images/Portfolio/portfolio1.jpg', title: 'Corporate Stationery', tags: ['Branding', 'Design'] },
];


// === Helper Components for Icons ===
const ArrowUpIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 19V5M12 5L5 12M12 5L19 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);


// === Reusable Component for each Portfolio Item ===
function WorkItem({ imageSrc, title, tags }) {
  return (
    // Mobile par neeche ka gap kam
    <div className="mb-12 md:mb-16">
      <div className="relative mt-12 md:mt-16">
        {/* CHANGE: Image ki height mobile aur desktop ke liye alag hai */}
        <div className="relative w-full h-[80vh] md:h-[400vh] rounded-none md:rounded-3xl overflow-hidden">
          <Image src={imageSrc} alt={title} fill className="object-cover" sizes="100vw" />
        </div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
          {/* CHANGE: Button ka size mobile aur desktop ke liye alag hai */}
          <button aria-label="View details" className="h-20 w-20 md:h-24 md:w-24 bg-white rounded-full flex items-center justify-center border-8 border-[#f0f0f0] group">
            <span className="text-black transition-transform duration-300 ease-in-out group-hover:translate-y-2"><ArrowUpIcon /></span>
          </button>
        </div>
      </div>
      <div className="container mx-auto max-w-7xl px-6 lg:px-8">
        {/* CHANGE: Neeche wale text ka margin aur size mobile ke liye a_cha hai */}
        <div className="text-center mt-16 md:mt-20">
          <h3 className="text-2xl md:text-3xl font-bold text-black">{title}</h3>
          <p className="text-gray-500 mt-2">{tags.join(', ')}</p>
        </div>
      </div>
    </div>
  );
}


// === Main Component ===
export default function CreativeWork() {
  const [activeFilter, setActiveFilter] = useState('View All');
  const filters = ['View All', 'Branding', 'Design', 'Printing'];
  const [filteredItems, setFilteredItems] = useState(workItems);

  const handleFilterClick = (filter) => {
    setActiveFilter(filter);
    if (filter === 'View All') {
      setFilteredItems(workItems);
    } else {
      const newItems = workItems.filter(item => item.tags.includes(filter));
      setFilteredItems(newItems);
    }
  };

  return (
    // CHANGE: Section ki opar se padding mobile ke liye kam hai
    <section className="w-full bg-[#f0f0f0] pt-24 md:pt-40">
      <div className="container mx-auto max-w-7xl px-6 lg:px-8">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div className="flex items-end">
            {/* CHANGE: Heading ka size mobile ke liye a_cha hai */}
            <h1 className={`${styles.textClassic} text-6xl md:text-9xl font-black tracking-tighter leading-none`}>
              CLASSIC
            </h1>
            <div className="flex flex-col ml-3 md:ml-4 mb-1 md:mb-3">
                <h2 className="text-black text-2xl md:text-4xl font-black tracking-tighter leading-tight">
                  CREATIVE
                </h2>
                <h2 className="text-black text-2xl md:text-4xl font-black tracking-tighter leading-tight">
                  WORK
                </h2>
            </div>
          </div>
          <nav className="flex items-center gap-2 flex-wrap">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => handleFilterClick(filter)}
                className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-200 ${
                  activeFilter === filter
                    ? styles.filterButtonActive
                    : 'text-gray-500 hover:text-black'
                }`}
              >
                {filter}
              </button>
            ))}
          </nav>
        </header>
      </div>
      
      <div>
        {filteredItems.map((item, index) => (
          <WorkItem 
            key={index}
            imageSrc={item.imageSrc}
            title={item.title}
            tags={item.tags}
          />
        ))}
      </div>
    </section>
  );
}