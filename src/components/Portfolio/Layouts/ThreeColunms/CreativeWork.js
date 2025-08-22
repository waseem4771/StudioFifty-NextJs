// components/CreativeWork.js
'use client';

import Image from 'next/image';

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
    <div className="mb-12 md:mb-16">
      {/* Har image ke opar wala margin bhi thora kam kar sakte hain */}
      <div className="relative mt-8 md:mt-12"> 
        <div className="relative w-full h-[80vh] md:h-[400vh] rounded-none md:rounded-3xl overflow-hidden">
          <Image src={imageSrc} alt={title} fill className="object-cover" sizes="100vw" />
        </div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
          <button aria-label="View details" className="h-20 w-20 md:h-24 md:w-24 bg-white rounded-full flex items-center justify-center border-8 border-[#f0f0f0] group">
            <span className="text-black transition-transform duration-300 ease-in-out group-hover:translate-y-2"><ArrowUpIcon /></span>
          </button>
        </div>
      </div>
      <div className="container mx-auto max-w-7xl px-6 lg:px-8">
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
  return (
    // YAHAN TABDEELI KI GAI HAI: pt-24 aur md:pt-40 ko hata diya gaya hai
    <section className="w-full bg-[#f0f0f0]">
      <div>
        {workItems.map((item, index) => (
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