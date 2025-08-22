




'use client'

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './DesignSection.module.css';

export default function DesignSection() {
  // --- Button Animation ke liye State aur Ref ---
  const [transform, setTransform] = useState('translate(0px, 0px)');
  const sectionRef = useRef(null);

  const handleMouseMove = (e) => {
    const section = sectionRef.current;
    if (!section) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = section.getBoundingClientRect();
    const mouseX = clientX - left;
    const mouseY = clientY - top;
    const moveX = (mouseX - width / 2) / 15;
    const moveY = (mouseY - height / 2) / 15;
    setTransform(`translate(${moveX}px, ${moveY}px)`);
  };

  const handleMouseLeave = () => {
    setTransform('translate(0px, 0px)');
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (section) {
      section.addEventListener('mousemove', handleMouseMove);
      section.addEventListener('mouseleave', handleMouseLeave);
    }
    return () => {
      if (section) {
        section.removeEventListener('mousemove', handleMouseMove);
        section.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="w-full bg-[#f0f0f0] pt-20 md:pt-32 pb-48 md:pb-48 text-black overflow-hidden"
    >
      {/* === Top Header Section (Full Width) === */}
      <div className="w-full px-6 md:px-12 mb-24">
        <div className="max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-extrabold uppercase tracking-tighter leading-none">
            Uncover the heart <br /> of our design
          </h1>
          <p className="mt-6 text-lg text-gray-700 max-w-xl">
            Bellentesque in tempus sem consectetur venenatis urna morbi vitae volutpat metus integer finibus risus mi sed rameshwer lokal.
          </p>
        </div>
      </div>
      
      {/* === Images and Button Container (Left Space ke Saath) === */}
      <div className="w-full relative px-6 md:pl-48 md:pr-12">
        {/* === Images Grid === */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-16 items-start">
          
          {/* --- Column 1: Image --- */}
          <div className="flex flex-col gap-10 text-center">
            <div className="rounded-2xl overflow-hidden mt-0 md:mt-40 h-[550px] w-full relative">
              <Image src="/images/AboutUs/about1.jpg" alt="Designer" fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw"/>
            </div>
          </div>

          {/* --- Column 2: Image + 65% Text --- */}
          <div className="flex flex-col gap-10 text-center">
            <div className="rounded-2xl overflow-hidden mt-0 md:mt-20 h-[550px] w-full relative">
              <Image src="/images/AboutUs/about3.jpg" alt="Two women" fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw"/>
            </div>
            <div>
              <span className={`${styles.textStroke} font-mono text-8xl font-bold`}>65%</span>
              <p className="mt-2 text-gray-600 max-w-xs mx-auto">Duis aute irure dolor in rere lore henderit in volua sint ocaecat cupidatat nones proent.</p>
            </div>
          </div>

          {/* --- Column 3: Image + 85% Text --- */}
          <div className="flex flex-col gap-10 text-center">
            <div className="rounded-2xl overflow-hidden h-[550px] w-full relative">
              <Image src="/images/AboutUs/about4.jpg" alt="Office" fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw"/>
            </div>
            <div>
              <span className={`${styles.textStroke} font-mono text-8xl font-bold`}>85%</span>
              <p className="mt-2 text-gray-600 max-w-xs mx-auto">Duis aute irure dolor in rere lore henderit in volua sint ocaecat cupidatat nones proent.</p>
            </div>
          </div>

        </div>
        
        {/* === LET'S START BUTTON === */}
        {/* Button ko thoda aur neeche (-bottom-32) kiya hai */}
        <div className="mt-16 flex justify-center md:absolute md:left-[72%] md:-translate-x-1/2 md:-bottom-32">
          <Link 
            href="/contact" 
            className={styles.letsStartButton}
            style={{ transform: transform }}
          >
            LET&apos;S<br />START
          </Link>
        </div>

      </div>
    </section>
  );
}