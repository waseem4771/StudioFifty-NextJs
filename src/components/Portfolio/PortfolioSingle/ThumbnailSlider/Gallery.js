// components/Gallery.js
'use client';

import React, { useState } from 'react';
import Image from 'next/image';

import styles from './Gallery.module.css';

const galleryData = [
  { id: 1, src: '/images/Thumbnail/thumbnail8.jpg', alt: 'A small futuristic car on a city street at dusk' },
  { id: 2, src: '/images/Thumbnail/thumbnail7.jpg', alt: 'A person in a white outfit kicking in the air' },
  { id: 3, src: '/images/Thumbnail/thumbnail10.jpg', alt: 'A modern office interior with plants' },
  { id: 4, src: '/images/Thumbnail/thumbnail9.jpg', alt: 'Hands shaping clay on a pottery wheel' },
  { id: 5, src: '/images/Thumbnail/thumbnail1.jpg', alt: 'A modern house by a pool at sunset' },
  { id: 6, src: '/images/Thumbnail/thumbnail2.jpg', alt: 'Another description' },
  { id: 7, src: '/images/Thumbnail/thumbnail6.jpg', alt: 'Another description' },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(galleryData[3]);

  const handleThumbnailClick = (image, event) => {
    setSelectedImage(image);
    event.currentTarget.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center'
    });
  };

  return (
    <section className={styles.sectionContainer}>
      <div className={styles.container}>
        <div className={styles.mainViewer}>
          <div className={styles.imageWrapper}>
            <Image
              key={selectedImage.id}
              src={selectedImage.src}
              alt={selectedImage.alt}
              fill
              sizes="100vw"
              className={`${styles.mainImage} ${styles.fadeIn}`}
            />
          </div>
        </div>
        <div className={styles.thumbnailContainer}>
          <div className={styles.thumbnailList}>
            {galleryData.map((image) => (
              <button
                key={image.id}
                onClick={(e) => handleThumbnailClick(image, e)}
                className={`${styles.thumbnailButton} ${selectedImage.id === image.id ? styles.selected : ''}`}
              >
                <Image
                  src={image.src}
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
    </section>
  );
}