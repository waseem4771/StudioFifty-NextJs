// components/ServicesStudio.js

'use client'

import { useState } from 'react'
import Image from 'next/image'
// CSS Module import ki zaroorat nahi hai

// Play Button SVG Icon
function PlayIcon() {
  return (
    <svg width="24" height="28" viewBox="0 0 24 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.5 11.567C24.5 12.7214 24.5 15.2786 22.5 16.433L4.5 26.7942C2.5 27.9487 0 26.6701 0 24.3612V3.63878C0 1.32988 2.5 0.0513105 4.5 1.20577L22.5 11.567Z" fill="white"/>
    </svg>
  )
}

// Main Section Component
export default function ServicesStudio() {
  const [isVideoVisible, setIsVideoVisible] = useState(false);
  const YOUTUBE_VIDEO_ID = 'dQw4w9WgXcQ'; // Yahan apni YouTube video ki ID daalein

  return (
    // CHANGE 2: Section ko oopar kar diya hai (top padding kam kar ke)
    <section className="bg-neutral-100 pt-16 pb-24 sm:pb-32">
      
      {/* CHANGE 1: Container se max-width aur padding hata di hai taaki image poori width le */}
      <div className="mx-auto">
        
        {/* Heading ko comment out hi rakha hai */}
        {/* <div className="flex justify-center items-center gap-4 mb-16"> ... </div> */}

        {/* CHANGE 3: Image/Video container par negative margin lagaya hai taaki yeh oopar move ho jaye */}
        <div className="relative aspect-video w-full rounded-none md:rounded-3xl overflow-hidden shadow-lg md:-mt-20">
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
                src="/images/Testimonial/testamonial4.jpg" // Make sure this path is correct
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