// components/HeroSlider.js
'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { Observer } from 'gsap/Observer';

import styles from './HeroSlider.module.css';
import { slidesData, ArrowLeftIcon, ArrowRightIcon } from './slider-data';

gsap.registerPlugin(Observer);

export default function HeroSlider() {
    const [activeIndex, setActiveIndex] = useState(0);
    const isAnimating = useRef(false);
    const continuousAnimation = useRef(null);

    // Smooth 3D slide transition
    const goToSlide = useCallback((index) => {
        const oldIndex = activeIndex;
        if (index === oldIndex || isAnimating.current) return;

        isAnimating.current = true;
        setActiveIndex(index);

        const tl = gsap.timeline({ onComplete: () => { isAnimating.current = false; } });

        const oldSlide = `.${styles.slide}[data-index="${oldIndex}"]`;
        const newSlide = `.${styles.slide}[data-index="${index}"]`;

        tl
          .to(`${oldSlide} .imageWrapper`, { scale: 0.85, ease: 'power3.in', duration: 0.8 })
          .to(oldSlide, { autoAlpha: 0, ease: 'power3.in', duration: 0.8 }, "<")
          .to(`${oldSlide} .slideContent`, { autoAlpha: 0, y: -50, ease: 'power3.in', duration: 0.6 }, "<")
          .set(newSlide, { autoAlpha: 1 })
          .from(`${newSlide} .imageWrapper`, { scale: 1.15, ease: 'power3.out', duration: 0.8 })
          .fromTo(`${newSlide} .slideContent`,
            { autoAlpha: 0, y: 50 },
            { autoAlpha: 1, y: 0, ease: 'power3.out', duration: 0.7 },
          "-=0.6")
          .from(`${newSlide} .icon`, {
            autoAlpha: 0, scale: 0.2, rotationY: -360, ease: 'elastic.out(1, 0.6)', duration: 1.2,
        }, "-=0.5");
    }, [activeIndex]);

    // Scroll ko control karne wala logic
    useEffect(() => {
        const handleNext = () => goToSlide((activeIndex + 1) % slidesData.length);
        const handlePrev = () => goToSlide((activeIndex - 1 + slidesData.length) % slidesData.length);

        const observer = Observer.create({
            target: window, type: 'wheel,touch,pointer', wheelSpeed: -1,
            onDown: handleNext, onUp: handlePrev,
            tolerance: 15, preventDefault: true,
        });
        return () => observer.kill();
    }, [activeIndex, goToSlide]);

    // Icon ki continuous animation
    useEffect(() => {
        if (continuousAnimation.current) {
            continuousAnimation.current.kill();
        }
        const activeIcon = `.${styles.slide}[data-index="${activeIndex}"] .${styles.icon}`;
        
        continuousAnimation.current = gsap.to(activeIcon, {
            y: -15,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            duration: 1.0,
            delay: 1,
        });
    }, [activeIndex]);

    // Page load par pehli slide ki animation
    useEffect(() => {
        gsap.set(`.${styles.slide}`, { autoAlpha: 0 });
        gsap.set(`.${styles.slide}[data-index="0"]`, { autoAlpha: 1 });

        gsap.fromTo(`.${styles.slide}[data-index="0"] .slideContent`,
            { autoAlpha: 0, y: 30 },
            { autoAlpha: 1, y: 0, ease: 'power2.out', duration: 0.8, delay: 0.2 }
        );
    }, []);

    return (
        <main className={styles.heroContainer}>
            <div className={styles.slidesWrapper}>
                {slidesData.map((slide, index) => (
                    <div key={slide.id} className={styles.slide} data-index={index}>
                        <div className={styles.imageWrapper}>
                            <Image src={slide.image} alt={slide.textLine1 + ' ' + slide.textLine2} fill priority={index === 0} sizes="100vw" className={styles.slideImage} />
                        </div>
                        <div className={styles.overlay}></div>
                        <div className={styles.slideContent}>
                            <h1 className={styles.heading}>
                                <span>{slide.textLine1}</span>
                                <span className={styles.textLineTwo}>{slide.textLine2}</span>
                                <slide.Icon className={styles.icon} />
                            </h1>
                        </div>
                    </div>
                ))}
            </div>

            <div className={styles.controls}>
                <button onClick={() => goToSlide((activeIndex - 1 + slidesData.length) % slidesData.length)} className={styles.navButton}><ArrowLeftIcon /> PREV</button>
                <div className={styles.dots}>
                    {slidesData.map((_, index) => (
                        <button key={index} onClick={() => goToSlide(index)} className={`${styles.dot} ${activeIndex === index ? styles.activeDot : ''}`} aria-label={`Go to slide ${index + 1}`} />
                    ))}
                </div>
                <button onClick={() => goToSlide((activeIndex + 1) % slidesData.length)} className={styles.navButton}>NEXT <ArrowRightIcon /></button>
            </div>
        </main>
    );
}