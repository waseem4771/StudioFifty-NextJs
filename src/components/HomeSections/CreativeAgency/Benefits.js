

'use client'
import React, { useRef } from 'react';
import Image from 'next/image';
import styles from './Benefits.module.css';
// Framer Motion se zaroori cheezein import karein
import { motion, useScroll, useTransform } from 'framer-motion';

// 3 slides ka data
const benefitsData = [
  {
    imageSrc: "/images/Hero/hero1.jpg",
    altText: "Camera on a tripod in a scenic mountain landscape",
    title: "Adaptive design<br/>solutions",
  },
  {
    imageSrc: "/images/Hero/hero8.jpg",
    altText: "A person working on a laptop with code",
    title: "Seamless user<br/>experience",
  },
  {
    imageSrc: "/images/AboutUs/about1.jpg",
    altText: "A team collaborating around a table",
    title: "Collaborative<br/>workflows",
  }
];

const Benefits = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Smooth animation timing - Is mein koi tabdeeli nahi ki gayi
  const firstOpacity = useTransform(scrollYProgress, [0, 0.28, 0.38], [1, 1, 0]);
  const firstY = useTransform(scrollYProgress, [0.28, 0.38], ["0%", "-40%"]);
  const firstScale = useTransform(scrollYProgress, [0.28, 0.38], [1, 0.95]);

  const secondOpacity = useTransform(scrollYProgress, [0.38, 0.5, 0.68, 0.78], [0, 1, 1, 0]);
  const secondY = useTransform(scrollYProgress, [0.38, 0.5, 0.68, 0.78], ["40%", "0%", "0%", "-40%"]);
  const secondScale = useTransform(scrollYProgress, [0.38, 0.5, 0.68, 0.78], [0.95, 1, 1, 0.95]);

  const thirdOpacity = useTransform(scrollYProgress, [0.78, 0.9], [0, 1]);
  const thirdY = useTransform(scrollYProgress, [0.78, 0.9], ["40%", "0%"]);
  const thirdScale = useTransform(scrollYProgress, [0.78, 0.9], [0.95, 1]);

  const slides = [
    { opacity: firstOpacity, y: firstY, scale: firstScale, data: benefitsData[0] },
    { opacity: secondOpacity, y: secondY, scale: secondScale, data: benefitsData[1] },
    { opacity: thirdOpacity, y: thirdY, scale: thirdScale, data: benefitsData[2] }
  ];

  return (
    // Fragment (<>) wapis laya gaya hai taake aakhri div kaam kare
    <>
      <section className="bg-gray-100">
        
        {/* === HEADING AB MOBILE RESPONSIVE HAI === */}
        <div className="pt-20 sm:pt-28 max-w-7xl mx-auto px-4 sm:px-8 text-center mb-16 sm:mb-24">
          <h2 className={`text-4xl sm:text-5xl lg:text-7xl font-light uppercase tracking-widest ${styles.textStrokeBlack}`}>
            Our Key
          </h2>
          <h1 className={`text-5xl sm:text-6xl lg:text-8xl font-black uppercase -mt-1 sm:-mt-2 lg:-mt-4 ${styles.benefitsTextEffect}`}>
            Benefits
          </h1>
        </div>

        <div ref={containerRef} className="relative h-[300vh]">
          <div className="sticky top-0 h-screen flex items-center justify-center">
            
            {slides.map((slide, index) => (
              <motion.div
                key={index}
                style={{ 
                  opacity: slide.opacity, 
                  y: slide.y,
                  scale: slide.scale
                }}
                className="absolute inset-0 flex items-center justify-center"
              >
                {/* === CONTENT CONTAINER AB MOBILE RESPONSIVE HAI === */}
                <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 h-[85vh] lg:h-[80vh]">
                  
                  {/* Layout mobile par 1 column aur desktop par 2 column ho jayega */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch h-full">
                    
                    {/* Image Container */}
                    <div className="h-full w-full">
                      <Image 
                        src={slide.data.imageSrc} 
                        alt={slide.data.altText}
                        width={1000}
                        height={750}
                        className="rounded-3xl object-cover w-full h-full"
                      />
                    </div>

                    {/* Text Container */}
                    <div className="flex flex-col justify-center text-center lg:text-left p-6 sm:p-8 bg-white rounded-3xl shadow-lg">
                      {/* === TEXT SIZE AB MOBILE RESPONSIVE HAI === */}
                      <h3 
                        className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black leading-tight"
                        dangerouslySetInnerHTML={{ __html: slide.data.title }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* === NEECHY KHAALI JAGAH AUR KAM KARDI GAYI HAI === */}
      <div className="h-10 bg-gray-100"></div>
    </>
  );
};

export default Benefits;