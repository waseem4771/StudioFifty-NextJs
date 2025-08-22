



'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import styles from './Awards.module.css';

// Data (isme koi change nahi)
const awardsData = [
    {
    title: 'Design Mastery',
    year: '2024',
    category: 'Graphic Design',
    imageSrc: '/images/AboutMe/award2.jpg',
  },
  {
    title: 'Artistic Brilliance',
    year: '2023',
    category: 'Photography',
    imageSrc: '/images/AboutUs/about4.jpg',
  },
  {
    title: 'Capture Legend',
    year: '2022',
    category: 'Creative Work',
    imageSrc: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1770',
  },
  {
    title: 'Studio Leaders',
    year: '2020',
    category: 'Info Graphic',
    imageSrc: 'https://images.unsplash.com/photo-1543286386-713bdd548da4?q=80&w=1770',
  },
  {
    title: 'Visual Honors',
    year: '2018',
    category: 'Website Design',
    imageSrc: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1770',
  },
];


export default function AwardsSection() {
  const [activeImage, setActiveImage] = useState(awardsData[1].imageSrc);

  return (
    // CHANGE 1: Section ki vertical padding aur kam kar di hai
    // py-12 md:py-16  -->  py-10 md:py-12
    <section className="w-full bg-black text-white py-10 md:py-12 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* ===== TOP HEADING SECTION (Changes Here) ===== */}
        <div>
          <h1 className={`${styles.textStroke} text-5xl md:text-7xl font-extrabold uppercase tracking-widest leading-tight`}>
            Notable
          </h1>
          
          <div className="flex items-center -mt-2 md:-mt-6">
            {/* CHANGE 2: "Awards" text ko bhi horizontally phela diya hai */}
            <h2 className="text-5xl md:text-7xl font-extrabold uppercase text-gray-300 leading-tight tracking-widest">
              Awards
            </h2>
            <div className="ml-4 text-left">
              <span className="text-xl font-semibold uppercase">Our</span><br />
              <span className="text-xl font-semibold uppercase -mt-2 block">Success</span>
            </div>
          </div>
        </div>

        {/* Baki section me koi change nahi */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 md:-ml-8">
            {awardsData.map((award) => (
              <div key={award.title} className="group relative cursor-pointer" onMouseEnter={() => setActiveImage(award.imageSrc)}>
                <span className="absolute left-0 top-1/2 -translate-y-1/2 text-3xl text-gray-400 opacity-0 group-hover:opacity-100 transition-all duration-300">•</span>
                <div className="flex justify-between items-center transition-transform duration-300 ease-in-out group-hover:translate-x-8">
                  <h3 className="text-3xl font-bold">{award.title}</h3>
                  <p className="text-gray-400 text-right whitespace-nowrap">/ {award.year}, {award.category}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center md:justify-end">
            <div className={`${styles.wobbleContainer} w-[300px] h-[300px] md:w-[400px] md:h-[400px]`}>
              <Image
                key={activeImage}
                src={activeImage}
                alt="Award related image"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}