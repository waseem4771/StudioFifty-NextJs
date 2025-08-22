// components/Portfolio.js
'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// === Portfolio Items ka Data ===
const portfolioItems = [
    { id: 1, imageSrc: '/images/AboutMe/aboutme2.jpg', title: 'Infinite Canvas', tags: ['Branding', 'Design'] },
    { id: 2, imageSrc: '/images/AboutMe/aboutme1.jpg', title: 'Prime Insights', tags: ['Design', 'Printing'] },
    { id: 3, imageSrc: '/images/AboutMe/award1.jpg', title: 'Elysian Fields', tags: ['Branding', 'Printing'] },
    { id: 4, imageSrc: '/images/AboutUs/about1.jpg', title: 'Prism Studios', tags: ['Branding', 'Design'] },
    { id: 5, imageSrc: '/images/AboutMe/award2.jpg', title: 'Summit Labs', tags: ['Design', 'Printing'] },
    { id: 6, imageSrc: '/images/AboutUs/about3.jpg', title: 'Cosmic Pulse', tags: ['Branding', 'Printing'] },
    { id: 7, imageSrc: '/images/AboutUs/about2.jpg', title: 'Nebula Works', tags: ['Branding', 'Design'] },
    { id: 8, imageSrc: '/images/AboutUs/about4.jpg', title: 'Vertex Drift', tags: ['Design', 'Printing'] },
    // --- Page 2 ka data ---
    { id: 9, imageSrc: '/images/Feature/feature1.jpg', title: 'Another Canvas', tags: ['Branding', 'Design'] },
    { id: 10, imageSrc: '/images/Feature/feature2.jpg', title: 'More Insights', tags: ['Design', 'Printing'] },
];

// === Arrow Icon Component ===
const ArrowRightIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);


// === Main Portfolio Component ===
export default function Portfolio() {
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 8;

  // Pagination logic
  const totalPages = Math.ceil(portfolioItems.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = portfolioItems.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="bg-[#f0f0f0] py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {currentItems.map((item) => (
            <Link href="#" key={item.id} className="block">
              {/* YAHAN TABDEELI KI GAI HAI: aspect ratio ko [2/3] kar diya hai */}
              <div className="overflow-hidden rounded-3xl aspect-[2/3]">
                <Image
                  src={item.imageSrc}
                  alt={item.title}
                  width={600}
                  height={900} // Naye aspect ratio (2:3) ke hisab se height update ki
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-6 text-center">
                <h3 className="text-xl font-bold text-black">{item.title}</h3>
                <p className="mt-1 text-gray-500">{item.tags.join(', ')}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* Pagination Controls */}
        <div className="mt-20 flex justify-center items-center gap-4">
          {[...Array(totalPages)].map((_, index) => {
            const pageNumber = index + 1;
            return (
              <button
                key={pageNumber}
                onClick={() => handlePageChange(pageNumber)}
                className={`h-10 w-10 flex items-center justify-center rounded-full text-sm font-semibold transition-colors ${
                  currentPage === pageNumber
                    ? 'border-2 border-black text-black'
                    : 'text-gray-500 hover:text-black'
                }`}
              >
                {pageNumber}
              </button>
            );
          })}
          {currentPage < totalPages && (
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              className="text-black"
              aria-label="Next Page"
            >
              <ArrowRightIcon />
            </button>
          )}
        </div>

      </div>
    </section>
  );
}