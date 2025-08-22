'use client'

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './AmeliaHero.module.css'; // CSS Module ko import karein

export default function AmeliaHero() {
  return (
    <section className="w-full bg-[#f0f0f0] py-20 md:py-28 text-black">
      {/* Main container ko 12-column grid banaya gaya hai */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 px-6 md:px-12">
        
        {/* === Content Wrapper (9 out of 12 columns) === */}
        {/* '-mt-24' se is block ko aur zyada oopar move kiya hai */}
        <div className="md:col-span-9 md:-mt-24">
          
          {/* === Image Section === */}
          <div className="rounded-2xl md:rounded-3xl overflow-hidden aspect-[3/4] relative">
            <Image
              src="/images/AboutMe/aboutme1.jpg" 
              alt="Portrait of Amelia Gibson, an artist"
              fill
              className="object-cover"
              priority 
              sizes="(max-width: 1024px) 100vw, 75vw"
            />
          </div>

          {/* === Text Content Section === */}
          <div className="mt-16 md:mt-20">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold uppercase tracking-tighter leading-none">
              <span>HI I&apos;M </span>
              <span className={styles.textStroke}>AMELIA GIBSON,</span>
              <br />
              <span>ARTIST IN PARIS.</span>
            </h1>

            {/* Social Links */}
            <div className="mt-8 flex items-center gap-x-4 text-base font-semibold">
              <Link href="#" className="hover:text-gray-600 transition-colors">fb.</Link>
              <Link href="#" className="hover:text-gray-600 transition-colors">in.</Link>
              <Link href="#" className="hover:text-gray-600 transition-colors">bh.</Link>
              <Link href="#" className="hover:text-gray-600 transition-colors">yt.</Link>
            </div>
          </div>

        </div>

        {/* Baaki 3 columns right side par apne aap khaali reh jayenge */}

      </div>
    </section>
  );
}