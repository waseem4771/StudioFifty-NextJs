



'use client'

import { useState } from 'react'
import Image from 'next/image'
import styles from './AboutStudio.module.css'

// Play Button SVG Icon
function PlayIcon() {
  return (
    <svg width="24" height="28" viewBox="0_0_24_28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.5 11.567C24.5 12.7214 24.5 15.2786 22.5 16.433L4.5 26.7942C2.5 27.9487 0 26.6701 0 24.3612V3.63878C0 1.32988 2.5 0.0513105 4.5 1.20577L22.5 11.567Z" fill="white"/>
    </svg>
  )
}

// Main Section Component
export default function AboutStudio() {
  const [isVideoVisible, setIsVideoVisible] = useState(false);
  const YOUTUBE_VIDEO_ID = 'dQw4w9WgXcQ'; // Yahan apni YouTube video ki ID daalein

  return (
    <section className="bg-neutral-100 py-24 sm:py-32">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div className="flex justify-center items-center gap-4 mb-16">
          <div className="text-right">
            <h2 className={`${styles.outlineNum} text-6xl sm:text-7xl font-black`}>ABOUT</h2>
            <h2 className={`${styles.outlineNum} text-6xl sm:text-7xl font-black -mt-3`}>OUR</h2>
          </div>
          <h2 className="text-8xl sm:text-9xl font-black text-black">STUDIO</h2>
        </div>

        {/* Video Thumbnail Section */}
        <div className="relative aspect-video w-full rounded-3xl overflow-hidden shadow-lg">
          {isVideoVisible ? (
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          ) : (
            <>
              <Image
                src="/images/Testimonial/testamonial5.jpg"
                alt="About our studio"
                fill
                className="object-cover"
                sizes="100vw"
              />
              <button
                type="button"
                aria-label="Play video"
                onClick={() => setIsVideoVisible(true)}
                className="absolute inset-0 flex items-center justify-center group"
              >
                <div className="h-24 w-24 sm:h-32 sm:w-32 rounded-full border-2 border-white/50 flex items-center justify-center transition-all duration-300 group-hover:bg-white/20 group-hover:border-white">
                  <div className="pl-2 sm:pl-3">
                    <PlayIcon />
                  </div>
                </div>
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  )
}





