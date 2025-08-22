


// components/ExpertiseSection.js

import React from 'react';
import styles from './Expertise.module.css';

// Arrow Icon Component
const ArrowIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="inline-block"
  >
    <path
      d="M5 19L19 5M19 5H5M19 5V19"
      stroke="black"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function ExpertiseSection() {
  return (
    <section className="w-full bg-[#f0f0f0] text-black py-12 md:py-16">
      <div className="container mx-auto px-6 md:px-12">

        {/* ===== TOP SECTION ===== */}
        <div className="flex justify-between items-start">
          
          {/* CHANGE: Heading ka font size aur chota kar diya hai */}
          {/* text-4xl md:text-6xl  -->  text-3xl md:text-5xl */}
          <h1 className="text-3xl md:text-5xl font-extrabold uppercase leading-tight">
            Expertise That Drives
            <br />
            My Creative Vision
          </h1>

          <div className="relative w-28 h-28 md:w-36 md:h-36 hidden md:block">
            <div className={styles.rotatingText}>
              <svg viewBox="0 0 150 150">
                <path
                  id="circlePath"
                  fill="none"
                  d="M 75, 75 m -60, 0 a 60,60 0 1,1 120,0 a 60,60 0 1,1 -120,0"
                />
                <text>
                  <textPath href="#circlePath" className="uppercase font-semibold text-lg tracking-widest">
                    • Contact Me • Contact Me • Contact Me
                  </textPath>
                </text>
              </svg>
            </div>
            <a
              href="#contact"
              className="absolute inset-0 flex items-center justify-center bg-transparent rounded-full"
            >
              <ArrowIcon />
            </a>
          </div>
        </div>

        {/* ===== BOTTOM SECTION ===== */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8">
          
          {/* Column 1 */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Creative Skills</h3>
            <p className="text-gray-700">
              Curabitur id erat variu bibe justo solliciudin aliquet antlacinia urna suscipit fringilla purus non consequat lorem ipsum velit.
            </p>
          </div>
          
          {/* Column 2 */}
          <div>
            <p className="text-gray-700 md:mt-[40px]">
              Vestibulum vitae nulla auctor sagittis deturpis fermentum gravida quam. Ined auctor reodio venenatis euismod libero nec.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}