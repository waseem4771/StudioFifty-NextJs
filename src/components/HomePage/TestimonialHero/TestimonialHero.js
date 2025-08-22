"use client"

import { useState, useMemo, useEffect } from "react"
import Image from "next/image"

/* JS ONLY (no TypeScript) */
function SmileSticker({ size = 76, className = "", style = {} }) {
  return (
    <div
      className={`rounded-full ring-4 ring-white shadow-[0_8px_30px_rgba(255,80,80,0.35)] ${className}`}
      style={{ width: size, height: size, ...style }}
      aria-hidden="true"
    >
      <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="g" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FF8A5C" />
            <stop offset="60%" stopColor="#FF3B30" />
            <stop offset="100%" stopColor="#E81224" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="48" fill="url(#g)" />
        <circle cx="35" cy="42" r="6" fill="#fff" />
        <circle cx="65" cy="42" r="6" fill="#fff" />
        <path d="M28 56c6 12 38 12 44 0" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      </svg>
    </div>
  )
}

export default function TestimonialHero() {
  const items = useMemo(
    () => [
      {
        headlineA: "A partner that ships, learns and iterates fast",
        headlineB: "your roadmap moves forward every week",
        name: "Jon Rivera",
        role: "Founder",
      },
      {
        headlineA: "Clients love the craft and clear communication",
        headlineB: "shipping quality on time with zero surprises",
        name: "Marcus Lane",
        role: "Product Lead",
      },
      {
        headlineA: "Design that feels human and performs at scale",
        headlineB: "we measure impact not just aesthetics",
        name: "Priya Kapur",
        role: "VP, Experience",
      },
      {
       headlineA: "Temor fuvit calis zet monirulcen talisced rimum",
        headlineB: "ferna torvat enique voleis vel dui vebulum",
        name: "Helena Wound",
        role: "Business Owner",
      },
    ],
    []
  )                                    

  const [index, setIndex] = useState(0)
  const active = items[index]

  // Scroll-driven sticker motion
  const [scrollY, setScrollY] = useState(0)
  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        setScrollY(window.scrollY || window.pageYOffset || 0)
        raf = 0
      })
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  // Map scrollY -> small but noticeable wiggle
  const s = Math.sin(scrollY * 0.015) // speed
  const translateY = s * 10 // px
  const rotate = s * 10 // deg
  const scale = 1 + Math.abs(s) * 0.07 // 1 → 1.07

  return (
    <section className="relative w-full bg-black text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] xl:grid-cols-[320px_1fr] gap-8 md:gap-10 items-center">
          {/* Left: avatar grid (bleeding to the very left) */}
          <div className="relative w-full p-2 md:p-3 pl-0 -ml-4 sm:-ml-6 lg:-ml-8 xl:-ml-10 2xl:-ml-[72px]">
            <div className="grid grid-cols-2 grid-rows-2 gap-3 md:gap-3.5 pr-1 sm:pr-2">
              <div className="relative aspect-square overflow-hidden rounded-2xl">
                <Image
                  src="/images/Testimonial/testamonial2.jpg"
                  alt="Client portrait 1"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 40vw, 280px"
                  priority
                />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-2xl">
                <Image
                  src="/images/Testimonial/testimonial1.jpg"
                  alt="Client portrait 2"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 40vw, 280px"
                />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-2xl">
                <Image
                  src="/images/Testimonial/testamonial4.jpg"
                  alt="Client portrait 3"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 40vw, 280px"
                />
              </div>
              <div className="aspect-square rounded-2xl bg-neutral-900/90 flex items-center justify-center">
                <span className="text-white/90 text-5xl md:text-6xl leading-none">{`“”`}</span>
              </div>
            </div>

            {/* Sticker overlaps tiles; scroll-driven transform */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <SmileSticker
                style={{
                  transform: `translateY(${translateY}px) rotate(${rotate}deg) scale(${scale})`,
                  willChange: "transform",
                }}
              />
            </div>
          </div>

          {/* Right: testimonial text */}
          <div className="relative">
            <h2 className="font-extrabold tracking-tight leading-[1.08] text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
              <span className="transition-opacity duration-300 ease-out block">{active.headlineA}</span>
              <span className="transition-opacity duration-300 ease-out block">{active.headlineB}</span>
            </h2>
            <div className="mt-5">
              <p className="text-lg md:text-xl font-extrabold">{active.name}</p>
              <p className="text-neutral-400 mt-1 text-sm md:text-base">{active.role}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right vertical dots -> clickable to change text */}
      <div className="hidden sm:flex flex-col items-center gap-3 absolute right-6 md:right-8 lg:right-10 xl:right-12 2xl:right-16 top-1/2 -translate-y-1/2">
        {items.map((_, i) => {
          const activeDot = i === index
          return (
            <button
              key={i}
              aria-label={`Show testimonial ${i + 1}`}
              aria-current={activeDot ? "true" : "false"}
              onClick={() => setIndex(i)}
              className={`h-3 w-3 rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white/80 ${
                activeDot ? "bg-white" : "border border-white/60 hover:border-white"
              }`}
            />
          )
        })}
      </div>
    </section>
  )
}
