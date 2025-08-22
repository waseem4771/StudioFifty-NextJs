'use client'

export default function HeroSection() {
  return (
    <section
      className="relative h-screen w-full overflow-hidden bg-black"
      style={{
        backgroundImage: "url('/images/Hero/hero3.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
      aria-label="Hero section with background image"
    >
      {/* Dark overlays for contrast */}
      <div className="absolute inset-0 bg-black/40" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/25" />

      {/* Centered text content */}
      <div className="relative z-10 flex h-full w-full items-center justify-center px-4">
        <div className="text-center text-white">
          {/* Top line – horizontally wider, vertically shorter */}
          <p className="uppercase font-semibold tracking-[0.35em] leading-none text-base sm:text-xl md:text-2xl lg:text-3xl mb-2 md:mb-3">
            <span className="inline-block origin-center transform-gpu will-change-transform scale-x-[1.16] scale-y-[0.86]">
              Crafting with
            </span>
          </p>

          {/* Big headline – stronger squash */}
          <h1 className="uppercase font-black leading-none drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)] text-4xl sm:text-5xl md:text-7xl lg:text-[9rem] tracking-[-0.02em]">
            <span className="inline-block origin-center transform-gpu will-change-transform scale-x-[1.26] scale-y-[0.82]">
              Bold Design
            </span>
          </h1>
        </div>
      </div>
    </section>
  )
}
