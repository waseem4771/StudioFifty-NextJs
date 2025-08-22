// components/ProjectCards.js

'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import styles from './ProjectCards.module.css'


const data = [
  { id: '04', title: 'Vertex Drift', tag: 'Marketing', img: '/images/Hero/hero1.jpg', variant: 'top-badge' },
  { id: '05', title: 'Prism Studios', tag: 'Web design', img: '/images/Hero/hero2.jpg', variant: 'bottom-arrow' },
  { id: '06', title: 'Serene Wave', tag: 'Web design', img: '/images/Hero/hero3.jpg', variant: 'top-badge' },
  { id: '07', title: 'Fusion Realm', tag: 'Digital Print', img: '/images/Hero/hero4.jpg', variant: 'bottom-arrow' },
  { id: '08', title: 'Orbit Quest', tag: 'Development', img: '/images/Testimonial/testamonial3.jpg', variant: 'top-badge' },
]

function TopBadge({ id }) {
  return (
    <div className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 z-10">
      <div className={`relative h-16 w-16 rounded-full bg-white ring-8 ring-[#EFEFEF] ${styles.badgeShadow} flex items-center justify-center`}>
        <span className="text-[18px] font-extrabold tracking-wide text-neutral-900">{id}</span>
      </div>
    </div>
  )
}

function BottomArrow() {
  return (
    <div className="pointer-events-auto absolute -bottom-7 left-1/2 -translate-x-1/2 z-10">
      <button
        type="button"
        aria-label="Open project"
        className={`h-14 w-14 rounded-full bg-white ring-8 ring-[#EFEFEF] ${styles.arrowShadow} flex items-center justify-center transition-transform hover:scale-105`}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 18L18 6M18 6H9M18 6V15" stroke="#111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  )
}

function Card({ item, index }) {
  const delaySeconds = index * 0.1;

  return (
    <article
      className={[
        'relative rounded-[22px] bg-white border border-neutral-200/60',
        'px-6 pt-12 pb-14 sm:px-7',
        // --- CHANGE: YAHAN CARD KI CHAUDAI BADHA DI GAYI HAI ---
        'flex-none w-[82vw] xs:w-[76vw] sm:w-[360px] lg:w-[380px]',
        styles.staggerIn,
      ].join(' ')}
      style={{ '--delay': `${delaySeconds}s` }}
    >
      {item.variant === 'top-badge' && <TopBadge id={item.id} />}

      {item.variant === 'top-badge' && (
        <header className="text-center mb-5">
          <h3 className="text-[22px] sm:text-[24px] font-extrabold tracking-tight text-neutral-900">{item.title}</h3>
          <p className="text-[15px] text-neutral-500 mt-1">{item.tag}</p>
        </header>
      )}

      <div className="relative aspect-[4/5] overflow-hidden rounded-[18px]">
        <Image
          src={item.img}
          alt={item.title}
          fill
          className={['object-cover', styles.imageCycle].join(' ')}
          style={{ '--img-delay': `${delaySeconds}s` }}
          sizes="(max-width: 1024px) 90vw, 380px"
          priority={index < 2}
        />
      </div>

      {item.variant === 'bottom-arrow' && (
        <header className="text-center mt-5">
          <h3 className="text-[22px] sm:text-[24px] font-extrabold tracking-tight text-neutral-900">{item.title}</h3>
          <p className="text-[15px] text-neutral-500 mt-1">{item.tag}</p>
        </header>
      )}

      {item.variant === 'bottom-arrow' && <BottomArrow />}
    </article>
  )
}

export default function ProjectCards() {
  const rowRef = useRef(null)
  const resetTimeoutRef = useRef(null)
  const intervalRef = useRef(null)

  useEffect(() => {
    const el = rowRef.current
    if (!el) return

    const measure = () => {
      const first = el.children[0]
      if (!first) return { step: 0, setWidth: 0 }
      const rect = first.getBoundingClientRect()
      const stylesComp = getComputedStyle(el)
      const gap = parseFloat(stylesComp.columnGap || stylesComp.gap || '0') || 0
      const step = rect.width + gap
      const itemsInSet = el.children.length / 2
      const setWidth = step * itemsInSet
      return { step, setWidth }
    }

    const tick = () => {
      const { step, setWidth } = measure()
      if (!step || !setWidth) return

      const nextLeft = el.scrollLeft + step
      el.scrollTo({ left: nextLeft, behavior: 'smooth' })

      if (nextLeft >= setWidth) {
        clearTimeout(resetTimeoutRef.current)
        resetTimeoutRef.current = setTimeout(() => {
          el.scrollTo({ left: el.scrollLeft - setWidth, behavior: 'auto' })
        }, 900)
      }
    }
    
    intervalRef.current = setInterval(tick, 4000)

    return () => {
      clearInterval(intervalRef.current)
      clearTimeout(resetTimeoutRef.current)
    }
  }, [])

  const items = [...data, ...data]

  return (
    <section className="w-full bg-[#EFEFEF] relative z-10 -mt-12"> 
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28"> 
        
        <header className="flex justify-end mb-12">
          <p className="text-neutral-500 text-sm">Home / Portfolio Slider</p>
        </header>

        <div
          ref={rowRef}
          className={['flex gap-8 md:gap-10 overflow-x-auto pt-8 pb-8', styles.noScroll].join(' ')}
          aria-label="Auto-advancing projects"
        >
          {items.map((item, i) => (
            <Card key={`${item.id}-${i}`} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}