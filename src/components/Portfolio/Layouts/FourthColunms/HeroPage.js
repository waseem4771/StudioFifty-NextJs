import React from 'react';
// Step 1: CSS Module ko import karein
import styles from './HeroPage.module.css';

export default function HeroPage() {
  return (
    // Step 2: Imported styles se container class apply karein
    <div className={styles.container}>
      
      <video
        autoPlay
        loop
        muted
        className={styles.backgroundVideo} // Style yahan se apply karein
      >
        {/* Is baat ko yaqeeni banayein ke path mein .mp4 hai */}
        <source src="/videos/layout1.mp4" type="video/mp4" />
        Aapka browser video tag ko support nahi karta.
      </video>

      <div className={styles.contentOverlay}>
        <h1 
          className={styles.title} // Style yahan se apply karein
          style={{ fontFamily: 'Montserrat, sans-serif' }} // Font family inline de sakte hain
        >
          Foure COLUMNS
        </h1>
      </div>

    </div>
  );
}