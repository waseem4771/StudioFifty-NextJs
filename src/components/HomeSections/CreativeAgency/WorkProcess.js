

"use client";
import React, { useState, useRef } from 'react';
import styles from './WorkProcess.module.css';

// Har step card ke liye ek chhota component
const StepCard = ({ number, title, className = '' }) => (
  // Card ki height ab responsive hai
  <div className={`relative bg-[#1C1C1C] p-6 rounded-3xl w-full h-48 sm:h-56 lg:h-64 flex flex-col justify-end ${className}`}>
    <span className={`absolute top-4 right-4 text-2xl sm:text-3xl font-bold ${styles.textStrokeGray}`}>{number}</span>
    <h3 className="text-white text-base sm:text-lg font-bold">{title}</h3>
  </div>
);

// "LET'S START" button ke liye alag component (animation ke liye)
const AnimatedButton = () => {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const ref = useRef(null);

  // Animation logic yahan hai (Desktop-only feature)
  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    setRotate({
      x: yPct * -120,
      y: xPct * 120,
    });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div 
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale3d(1.15, 1.15, 1.15)`,
        transition: "all 0.1s linear"
      }}
      // Button ka size ab responsive hai
      className="w-28 h-28 sm:w-32 sm:h-32 lg:w-36 lg:h-36 border border-white rounded-full flex items-center justify-center text-center"
    >
      <span className="text-white font-bold text-sm sm:text-base">LET&apos;S<br/>START</span>
    </div>
  );
};


const WorkProcessSection = () => {
  return (
    // Section ki padding ab responsive hai
    <section className="bg-black text-gray-300 py-16 sm:py-20 lg:py-28 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading Section ab responsive hai */}
        <div className="mb-16 sm:mb-20">
          <div className="flex flex-col items-start">
            <h2 className={`text-5xl sm:text-6xl lg:text-8xl font-black tracking-wider leading-none ${styles.textStrokeWhite}`}>STEPS</h2>
            <div className="flex items-center mt-[-5px] sm:mt-[-10px] lg:mt-[-20px]">
              <h2 className="text-4xl sm:text-5xl lg:text-7xl font-black text-gray-400">WE DO</h2>
              <p className="text-white font-semibold ml-3 sm:ml-4 text-xs sm:text-sm leading-tight">WORK<br/>PROCESS</p>
            </div>
          </div>
        </div>

        {/* Steps Grid Section */}
        <div className="relative">
          {/* Grid layout pehle se hi responsive tha */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
            <StepCard number="01" title="Initial Analysis" />
            <StepCard number="02" title="Design Execution" />
            {/* Yeh card sirf bade screen par oopar uthega */}
            <StepCard number="03" title="Quality Assurance" className="lg:-translate-y-24" />
            <StepCard number="04" title="Delivery Completion" />
          </div>

          {/* Button ki position ab responsive hai */}
          <div className="absolute top-full -translate-x-1/2 -translate-y-6 sm:-translate-y-8 z-10 left-1/2 lg:left-[58%]">
            <AnimatedButton />
          </div>
        </div>

        {/* Bottom Paragraph ab responsive hai */}
        <div className="mt-44 sm:mt-40 lg:mt-48 flex justify-center lg:justify-end">
          <p className="max-w-md text-gray-400 text-sm text-center lg:text-left">
            Pellentesque in tempus sem consectetur venenatis urna morbi vitae volutpat
            metus rahule integer finibus risus mi sed gravida nisi lobortis at proin lacinia ex nec
            enim bibendum nec interdum arcu pellentesqu purus ligula omodo id erat eu
            mollis.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WorkProcessSection;