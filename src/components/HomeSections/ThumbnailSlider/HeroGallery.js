// components/HeroGallery.js
'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

import styles from './HeroGallery.module.css';

const galleryData = [
  { id: 'img1', src: '/images/AboutUs/about3.jpg', thumbnail: '/images/AboutUs/about3.jpg', alt: 'A person in a white outfit kicking in the air' },
  { id: 'img2', src: '/images/Thumbnail/thumbnail10.jpg', thumbnail: '/images/Thumbnail/thumbnail10.jpg', alt: 'A modern office interior with plants' },
  { id: 'img3', src: '/images/Thumbnail/thumbnail9.jpg', thumbnail: '/images/Thumbnail/thumbnail9.jpg', alt: 'Hands shaping clay on a pottery wheel' },
  { id: 'img4', src: '/images/Thumbnail/thumbnail1.jpg', thumbnail: '/images/Thumbnail/thumbnail1.jpg', alt: 'A modern house by a pool at sunset' },
];

export default function HeroGallery() {
  const [activeImage, setActiveImage] = useState(galleryData[0]);
  const intervalRef = useRef(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  };
  const handleMouseEnter = () => setIsHovering(true);
  const handleMouseLeave = () => setIsHovering(false);

  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      const currentIndex = galleryData.findIndex(img => img.id === activeImage.id);
      const nextIndex = (currentIndex + 1) % galleryData.length;
      setActiveImage(galleryData[nextIndex]);
    }, 3000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [activeImage]);

  const handleThumbnailClick = (image) => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setActiveImage(image);
  };

  return (
    <div className={styles.heroSection}>
      <div className={styles.container}>

        <div 
          className={styles.imageViewer}
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <Image
            key={activeImage.id}
            src={activeImage.src}
            alt={activeImage.alt}
            fill
            sizes="100vw"
            className={`${styles.mainImage} ${styles.fadeIn}`}
            priority
          />
          <div className={styles.overlayText}>
            <h1>
              <span className={styles.textLine}>BRINGING LIFE</span>
              <span className={styles.textLine}>INTO FOCUS</span>
            </h1>
          </div>
        </div>

        <div className={styles.thumbnailContainer}>
          <div className={styles.thumbnailGlass}>
            <div className={styles.thumbnailList}>
              {galleryData.map((image) => (
                <button
                  key={image.id}
                  onClick={() => handleThumbnailClick(image)}
                  className={`${styles.thumbnailButton} ${
                    activeImage.id === image.id ? styles.selected : ''
                  }`}
                >
                  <Image
                    src={image.thumbnail}
                    alt={image.alt}
                    fill
                    sizes="20vw"
                    className={styles.thumbnailImage}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>

      {isHovering && (
        <div
          className={styles.customCursor}
          style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}
        >
          <svg
            className={styles.arrowSvg}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M5 19L19 5m0 0H5m14 0v14"
            ></path>
          </svg>
          
          <svg className={styles.rotatingText} viewBox="0 0 100 100">
            <path id="circlePath" fill="none" d="M 50, 50 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0" />
            <text>
              <textPath href="#circlePath">
                * VIEW THE PROJECT * VIEW THE PROJECT
              </textPath>
            </text>
          </svg>
        </div>
      )}
    </div>
  );
}