

'use client'

import { useState, useEffect } from 'react';

// Arrow Icon SVG (No change here)
const ArrowUpIcon = () => (
  <svg 
    width="16"
    height="16" 
    viewBox="0 0 24 24" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path 
      d="M12 19V5M12 5L5 12M12 5L19 12" 
      stroke="white" 
      strokeWidth="2.5"
      strokeLinecap="round" 
      strokeLinejoin="round"
    />
  </svg>
);

export default function BackToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    if (window.scrollY > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={scrollToTop}
      // === SIRF 'right' KI VALUE KO 0 KIYA HAI ===
      className={`
        fixed bottom-4 right-0 z-50  /* Mobile ke liye bilkul right par */
        md:bottom-8 md:right-0       /* Desktop ke liye bhi bilkul right par */
        
        flex flex-col items-center justify-center
        
        w-10 h-20 md:w-12 md:h-24
        
        bg-gray-900/60 text-white
        rounded-full shadow-lg backdrop-blur-sm /* STYLE WAHI HAI */
        hover:bg-gray-900/80
        focus:outline-none focus:ring-2 focus:ring-white/50
        
        transition-all duration-300 ease-in-out
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}
      `}
      aria-label="Go to top"
    >
      <ArrowUpIcon />
      <span 
        className="mt-1 font-semibold text-xs md:text-sm"
        style={{ writingMode: 'vertical-rl' }}
      >
        TOP
      </span>
    </button>
  );
}