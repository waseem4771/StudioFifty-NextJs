// components/LetsStartMarquee.js

import React from 'react';
import styles from './LetsStartMarquee.module.css';

const MarqueeItem = ({ isStroked = false }) => (
  <div className="flex-shrink-0 flex items-center whitespace-nowrap">
    <span className="mx-4 text-7xl md:text-8xl font-black tracking-tighter">*</span>
    <span 
      className={`text-7xl md:text-8xl font-black tracking-tighter ${isStroked ? styles.textStroke : 'text-black'}`}
    >
      LET&apos;S START
    </span>
  </div>
);

export default function LetsStartMarquee() {
  return (
    // === Yahan negative margin add kiya hai (-mt-16) ===
    <section className="w-full pb-10 bg-[#f0f0f0] overflow-hidden -mt-16">
      <div className={styles.animateScroll}>
        
        {/* First Set */}
        <MarqueeItem />
        <MarqueeItem isStroked={true} />
        <MarqueeItem />
        <MarqueeItem isStroked={true} />

        {/* Second Set (for seamless loop) */}
        <MarqueeItem />
        <MarqueeItem isStroked={true} />
        <MarqueeItem />
        <MarqueeItem isStroked={true} />

      </div>
    </section>
  );
}