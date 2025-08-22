// components/PricingHero.js

import React from 'react';
import Image from 'next/image';

export default function PricingHero() {
  return (
    // CHANGE 1: Section ki height mamooli si barha di hai
    // h-[70vh] md:h-[85vh]  -->  h-[75vh] md:h-[90vh]
    <div className="relative w-full h-[75vh] md:h-[90vh]">
      
      {/* Background Image - Is par 'object-cover' bilkul sahi kaam kar raha hai */}
      <Image
        src="/images/Hero/hero7.jpg" // Aap apni image ka path yahan daalein
        alt="A photographer holding a camera"
        fill
        className="object-cover z-0"
        priority
      />

      {/* Dark Overlay (No Change) */}
      <div className="absolute inset-0 bg-black/40 z-10"></div>

      {/* Centered Text (No Change) */}
      <div className="relative z-20 h-full flex items-center justify-center">
        <h1 
          className="text-white text-4xl md:text-6xl font-extrabold uppercase tracking-widest text-center leading-none"
          style={{ transform: 'scaleX(1.5)' }}
        >
          Pricing Plans
        </h1>
      </div>

    </div>
  );
}




