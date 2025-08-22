




'use client'

import React from 'react';
import styles from './Newsletter.module.css';

// Yeh SVG right side wala decorative graphic hai
const DecorativeGraphic = () => (
  <svg 
    width="450" 
    height="350" 
    viewBox="0 0 250 200" 
    // Color ko thoda behtar kiya hai (text-gray-700)
    className="absolute top-[-4rem] right-10 text-gray-700 hidden md:block" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Opacity ko 0.15 se badhakar 0.4 kar diya hai */}
    <g opacity="0.4"> 
      <path d="M150 160 C 230 160, 230 80, 150 80" stroke="currentColor" strokeWidth="1"/>
      <rect x="180" y="20" width="60" height="60" rx="15" fill="currentColor"/>
      <rect x="130" y="80" width="70" height="70" rx="15" fill="currentColor"/>
      <rect x="110" y="10" width="50" height="50" rx="15" fill="currentColor"/>
      <rect x="145" y="155" width="20" height="20" rx="5" fill="currentColor"/>
    </g>
  </svg>
);


export default function Newsletter() {
  return (
    <section className="bg-black text-white py-20 md:py-28 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10"> {/* z-10 taaki text oopar rahe */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          {/* Left Side: Content */}
          <div className="max-w-md">
            <h2 className="text-5xl md:text-6xl font-extrabold uppercase tracking-tight">
              Stay informed on <span className={styles.trendsText}>Trends</span>
            </h2>
            <p className="mt-6 text-gray-300">
              Glaebam ipsam nunc at hic reponat nam dicta lius te est iriure in aut stante inceptos scandalum.
            </p>
            
            <form className="mt-12">
              <div className={styles.formContainer}>
                <input 
                  type="email"
                  placeholder="Your e-mail"
                  className={styles.emailInput}
                  required 
                />
                <button type="submit" className={styles.submitButton} aria-label="Submit email">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M12 5L19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </form>
          </div>

          {/* Right Side - Iski zaroorat nahi hai, graphic absolute positioned hai */}
          <div className="hidden md:block">
             
          </div>
        </div>
      </div>
      
      {/* Absolute positioned SVG graphic (z-index iske container se kam hai) */}
      <DecorativeGraphic />

    </section>
  );
}