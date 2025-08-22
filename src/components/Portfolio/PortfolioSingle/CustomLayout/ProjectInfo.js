

// components/ProjectInfo.js
'use client'; // Client component banana zaroori hai animation ke liye

import React, { useRef } from 'react';
// Step 1: framer-motion se zaroori hooks import karein
import { motion, useInView } from 'framer-motion';

// Data (Ismein koi badlaav nahi)
const projectDetails = [
    { label: 'Publish Date', value: 'March 15, 2024' },
    { label: 'Project Type', value: 'Website Re-design' },
    { label: 'Client', value: 'Lorem Ipsum Inc.' },
    { label: 'Duration', value: '3 Weeks 2 Days' },
];

const AboutProject = () => (
  <>
    <p>
      Nulla facilisi lore sagittis lectus vel nulla hendr vel vestibulum purus sollicitudin ecequat vestibulum augue sit amet orci tincidunt variusenas.
    </p>
    <p>
      Nulla facilisi lore sagittis lectus vel nulla hendr vel vestibulum purus sollicitudin ecequat vestibulum augue sit amet orci tincidunt variusenas.
    </p>
  </>
);

export default function ProjectInfo() {
  // Step 2: Ref banayein taaki pata chale component screen par hai ya nahi
  const ref = useRef(null);
  // useInView hook batata hai ke 'ref' wala element view mein hai ya nahi
  // once: true ka matlab animation sirf ek baar chalega
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  // Step 3: Animation ke variants (styles) define karein
  const animationVariants = {
    // Shuruaati state (jab element chupa hua hai)
    hidden: { 
      opacity: 0, 
      y: 50,        // Thoda neeche se start hoga
      rotateX: -15  // Halka sa 3D tilt effect
    },
    // Final state (jab element dikh raha hai)
    visible: { 
      opacity: 1, 
      y: 0,         // Apni original position par aa jayega
      rotateX: 0,   // Bilkul seedha ho jayega
      transition: { 
        duration: 0.8, 
        ease: [0.6, 0.01, 0.05, 0.95] // Smooth animation effect
      } 
    },
  };

  return (
    // 'ref' ko main section par lagayein
    <section ref={ref} className="bg-[#f8f9fa] py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          
          {/* == Left Column: Project Details (ANIMATED) == */}
          {/* Step 4: Normal div ko 'motion.div' se replace karein */}
          <motion.div
            className="space-y-8"
            // Har element mein thoda sa delay daalne ke liye
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ staggerChildren: 0.2 }} // Bachhon ko ek-ek karke animate karega
          >
            {projectDetails.map((detail) => (
              <motion.div key={detail.label} variants={animationVariants}>
                <h3 className="text-base font-bold text-black tracking-wide">
                  {detail.label}
                </h3>
                <p className="mt-1 text-gray-600">{detail.value}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* == Right Column: Main Content (ANIMATED) == */}
          <div className="lg:col-span-2">
            {/* Project Title */}
            <motion.h1 
              className="text-4xl sm:text-5xl font-extrabold text-black uppercase tracking-wider leading-tight"
              variants={animationVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              transition={{ duration: 0.8, delay: 0.3 }} // Ismein thoda zyada delay
            >
              Crafting bold ideas for digital growth
            </motion.h1>

            {/* About Project Section */}
            <motion.div 
              className="mt-12"
              variants={animationVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              transition={{ duration: 0.8, delay: 0.5 }} // Aur ismein usse bhi zyada
            >
              <h2 className="text-2xl font-bold text-black">
                About Project
              </h2>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8 text-gray-700 leading-relaxed">
                <AboutProject />
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}