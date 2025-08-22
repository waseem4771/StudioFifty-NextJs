// components/ScrollingGallery.js
'use client';

// Step 1: useEffect, useRef, aur gsap ko import karein
import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger'; // ScrollTrigger plugin

import styles from './ScrollingGallery.module.css';

// Plugin ko register karein
gsap.registerPlugin(ScrollTrigger);

const galleryImages = [
  { id: 1, src: '/images/Thumbnail/thumbnail8.jpg', alt: 'Woman in a pink sweater leaning against a textured wall' },
  { id: 2, src: '/images/Thumbnail/thumbnail7.jpg', alt: 'Two yellow chairs and a table by a misty waterfront' },
  { id: 3, src: '/images/Thumbnail/thumbnail6.jpg', alt: 'Artistic shot of orange juice glasses on striped steps' },
  { id: 4, src: '/images/Thumbnail/thumbnail5.jpg', alt: 'Man jumping mid-air on a red platform' },
  { id: 5, src: '/images/Thumbnail/thumbnail4.jpg', alt: 'Two perfume bottles on a red shelf against a dark background' },
  { id: 6, src: '/images/Thumbnail/thumbnail3.jpg', alt: 'Another image description' },
  { id: 7, src: '/images/Thumbnail/thumbnail2.jpg', alt: 'Another image description' },
  { id: 8, src: '/images/Thumbnail/thumbnail1.jpg', alt: 'Another image description' },
  { id: 9, src: '/images/Thumbnail/thumbnail9.jpg', alt: 'Another image description' },
  { id: 10, src: '/images/Thumbnail/thumbnail10.jpg', alt: 'Another image description' },
];

export default function ScrollingGallery() {
  // Step 2: Main section aur gallery container ke liye ref banayein
  const sectionRef = useRef(null);
  const galleryRef = useRef(null);

  // Step 3: GSAP ka logic useEffect mein likhein
  useEffect(() => {
    const section = sectionRef.current;
    const gallery = galleryRef.current;
    
    // Yeh context GSAP animations ko saaf-suthre tareeke se manage karta hai
    let ctx = gsap.context(() => {
      
      // Animation define karein
      gsap.to(gallery, {
        // Gallery ko 'x' direction mein move karein
        x: () => -(gallery.scrollWidth - section.offsetWidth),
        ease: 'none', // Koi extra animation effect nahi, sirf scroll se link ho
        
        // ScrollTrigger configuration
        scrollTrigger: {
          trigger: section, // Is section par trigger hoga
          start: 'top top', // Jab section ka top, screen ke top se mile
          end: () => `+=${gallery.scrollWidth - section.offsetWidth}`, // Scroll ki lambai
          scrub: 1,       // Scroll se animation ko jod de (1 second ka delay)
          pin: true,        // Section ko screen par "pin" kar de
          invalidateOnRefresh: true, // Responsive hone par values dobara calculate kare
        },
      });

    }, section); // context ko section se scope karein

    // Component ke unmount hone par animations ko saaf karein
    return () => ctx.revert();

  }, []);

  return (
    // Step 4: sectionRef ko yahan attach karein
    <section ref={sectionRef} className={styles.section}>
      {/* Step 5: galleryRef ko yahan attach karein */}
      <div ref={galleryRef} className={styles.galleryContainer}>
        <div className={styles.spacer} />
        {galleryImages.map((image) => (
          <div key={image.id} className={styles.card}>
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 768px) 70vw, (max-width: 1200px) 40vw, 33vw"
              className={styles.image}
            />
          </div>
        ))}
        <div className={styles.spacer} />
      </div>
    </section>
  );
}











