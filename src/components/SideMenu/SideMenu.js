// components/SideMenu/SideMenu.js

import Link from 'next/link'
import Image from 'next/image'

// --- SVG Components (Inmein koi tabdeeli nahi) ---
function StudioLogoReal({ size = 40 }) {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" >
        <path d="M24 6L38 13L24 20L10 13L24 6Z" stroke="white" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M24 20L38 27L24 34L10 27L24 20Z" stroke="white" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M24 34L38 41L24 46L10 41L24 34Z" stroke="white" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M38 13L38 27M10 27L10 41" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M24 6V20M24 20V34M24 34V46" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    )
}

// Close (X) Icon
function CloseIcon() {
    return (
        // SVG mein transition add ki gayi hai taake animation smooth ho
        <svg className="transition-transform duration-300 ease-in-out group-hover:rotate-90" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 6L6 18M6 6L18 18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
    )
}


export default function SideMenu({ isOpen, onClose }) {
  return (
    // Main container jo poori screen cover karega
    // Animation ke liye classes add ki gayi hain
    <div 
      className={`fixed inset-0 z-50 flex justify-end transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} 
      aria-modal="true" 
      role="dialog"
    >
      
      {/* Backdrop (peeche ka semi-transparent background) */}
      <div 
        className="fixed inset-0 bg-black/60" 
        onClick={onClose}
      ></div>

      {/* Asal Side Panel */}
      {/* Panel ki slide animation ke liye classes add ki gayi hain */}
      <div 
        className={`relative z-10 flex flex-col w-full max-w-md h-full bg-[#111111] text-white overflow-y-auto transition-transform duration-500 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        
        {/* Header with Logo and Close button */}
        <div className="flex items-start justify-between p-8">
          <Link href="/" className="flex items-center gap-3" aria-label="Go to home" onClick={onClose}>
            <StudioLogoReal />
            <div className="flex flex-col leading-none">
              <span className="font-semibold text-xs tracking-[0.2em]">THE STUDIO</span>
              <span className="font-extrabold text-xl tracking-wider -mt-0.5">FIFTY</span>
            </div>
          </Link>

          {/* === BUTTON BEHTAR KIYA GAYA === */}
          {/* group class animation ke liye aur cursor-pointer cursor ke liye */}
          <button 
            onClick={onClose} 
            className="group cursor-pointer p-2 -mr-2 text-white/70 hover:text-white transition-colors"
            aria-label="Close menu"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Content Section */}
        <div className="px-8 pb-10 flex-grow">
            {/* Description Text */}
            <p className="text-xl md:text-2xl leading-relaxed text-white/80 mt-4">
                Fusce accumsan tincintrat allislor risus ulloer euoled vehicula dssai amassa cursus bibendum.
            </p>

            {/* === IMAGE GRID BEHTAR KIYA GAYA === */}
            <div className="grid grid-cols-2 gap-4 mt-10">
                {/* Image par hover effect ke liye classes add ki gayi hain */}
                <div className="overflow-hidden">
                    <Image src="https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=400" alt="Creative vase" width={200} height={200} className="object-cover w-full h-full aspect-square transition-transform duration-300 ease-in-out hover:scale-110" />
                </div>
                <div className="overflow-hidden"> 
                    <Image src="/images/Grid/grid2.jpg" alt="Dancer" width={200} height={200} className="object-cover w-full h-full aspect-square transition-transform duration-300 ease-in-out hover:scale-110" />
                </div>
                <div className="overflow-hidden">
                    <Image src="/images/Service/service3.jpg" alt="Pottery making" width={200} height={200} className="object-cover w-full h-full aspect-square transition-transform duration-300 ease-in-out hover:scale-110" />
                </div>
                <div className="overflow-hidden">
                    <Image src="/images/Testimonial/testamonial4.jpg" alt="Modern architecture" width={200} height={200} className="object-cover w-full h-full aspect-square transition-transform duration-300 ease-in-out hover:scale-110" />
                </div>
            </div>

            {/* Divider */}
            <hr className="border-white/20 my-10" />

            {/* Contact Us Section */}
            <div>
                <h2 className="text-3xl font-bold">Contact Us</h2>
                <div className="mt-6 space-y-3 text-white/80 text-lg">
                    <p>456, King Road Lorem, New York</p>
                    <a href="mailto:studiofifty@example.com" className="block hover:text-white transition-colors duration-200">studiofifty@example.com</a>
                    <a href="tel:+001234567890" className="block hover:text-white transition-colors duration-200">+00 123 456 7890</a>
                </div>
                <div className="flex items-center gap-6 mt-8 font-bold text-lg">
                    <a href="#" className="hover:text-white transition-colors duration-200">fb.</a>
                    <a href="#" className="hover:text-white transition-colors duration-200">in.</a>
                    <a href="#" className="hover:text-white transition-colors duration-200">bh.</a>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}