import React from 'react';
import Image from 'next/image'; // Step 1: Image component ko import karein
import styles from './HeroPage.module.css';

export default function HeroPage() {
  return (
    <div className={styles.container}>
      
      {/* Step 2: Video ki jagah Image component istemaal karein */}
      <Image
        // Apni image ka path yahan dein
        src="/images/Hero/hero8.jpg" 
        alt="Hero background image"
        layout="fill" // Yeh poore container ko cover karne ke liye zaroori hai
        objectFit="cover" // Yeh 'object-fit: cover' CSS property apply karta hai
        priority // Isse image jaldi load hogi (LCP ke liye achha hai)
        className={styles.backgroundImage} // CSS class apply karein
      />

      {/* Step 3: Text wala content overlay हटा दिया गया है */}

    </div>
  );
}