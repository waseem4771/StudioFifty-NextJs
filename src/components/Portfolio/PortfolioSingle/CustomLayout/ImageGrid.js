// components/ImageGrid.js
'use client'; // 'onClick' event ke liye client component zaroori hai

import React from 'react';
import Image from 'next/image';

// Step 1: CSS Module ko import karein
import styles from './ImageGrid.module.css';

// Gallery ke liye data
const galleryImages = [
  { id: 1, src: '/images/Grid/grid1.jpg', alt: 'A neon sign in a city' },
  { id: 2, src: '/images/Grid/grid3.jpg', alt: 'Yellow bags on a balcony overlooking the sea' },
  { id: 3, src: '/images/Grid/grid2.jpg', alt: 'A person dancing with red light effects' },
];

// Arrow Icon (Top button ke liye)
const ArrowUpIcon = () => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        style={{ height: '1rem', width: '1rem' }} 
        fill="none" 
        viewBox="0 0 24 24" 
        stroke="currentColor" 
        strokeWidth={3}
    >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
    </svg>
);


export default function ImageGrid() {

  // Page ko top par scroll karne ke liye function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    // Step 2: Imported styles se classes apply karein
    <section className={styles.sectionContainer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          
          {galleryImages.map((image, index) => (
            <div key={image.id} className={styles.card}>
              
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className={styles.image}
              />

              {/* Sirf aakhri image par 'TOP' button dikhayein */}
              {index === galleryImages.length - 1 && (
                <button
                  onClick={scrollToTop}
                  className={styles.topButton}
                  aria-label="Scroll to top"
                >
                  {/* === BADLAAV YAHAN KIYA GAYA HAI: "TOP" text hata diya gaya hai === */}
                  <ArrowUpIcon />
                </button>
              )}

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}