


'use client';

import React, { useState } from 'react';
import styles from './TestimonialSlider.module.css';

// ... (Icons aur Data waise hi rahenge) ...

const ArrowLeft = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const ArrowRight = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const testimonials = [
  { quote: 'Optra ipsum dolor sit amet posuere interdum ac nisl fringilla ut arcu convallis suscipit leo', author: 'Helena Wound', role: 'Legal Advisor' },
  { quote: 'This is the second testimonial. It showcases the seamless transition and dynamic content loading.', author: 'John Doe', role: 'Product Manager' },
  { quote: 'A third and final quote to demonstrate the looping functionality of this awesome slider.', author: 'Jane Smith', role: 'Lead Designer' },
];


export default function TestimonialSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  const goToPrev = () => setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  const goToNext = () => setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));

  return (
    <section className="bg-[#f0f0f0] w-full pt-12 pb-16 sm:pt-16 sm:pb-24 md:-mt-24">
      <div className="container mx-auto max-w-7xl px-6 lg:px-8">
        <div className={styles.sliderContainer}>
          <button onClick={goToPrev} className={styles.navButton} aria-label="Previous testimonial">
            <ArrowLeft />
          </button>
          <div className={styles.contentWrapper}>
            {testimonials.map((testimonial, index) => (
              <div key={index} className={`${styles.testimonial} ${index === activeIndex ? styles.testimonialActive : ''}`}>
                <blockquote className={styles.quote}>
                  {testimonial.quote}
                </blockquote>
                <div className="mt-8 sm:mt-12 text-center">
                  <p className={styles.author}>{testimonial.author}</p>
                  <p className={styles.role}>{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
          <button onClick={goToNext} className={styles.navButton} aria-label="Next testimonial">
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}