"use client"

export default function CreativeStudio() {
  return (
    <>
      <main className="min-h-screen bg-neutral-100">
        <section className="mx-auto max-w-7xl px-4 py-10 md:px-8 md:py-12 lg:py-16">
          <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-8">
            {/* Left: Headline */}
            <div className="md:col-span-7">
              <h1 className="uppercase tracking-[-0.02em] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-black leading-[0.95]">
                {"WE ARE A CREATIVE"}
                <br />
                {"STUDIO FROM PARIS"}
              </h1>
            </div>

            {/* Middle: Sparkles */}
            <div className="relative md:col-span-1 hidden md:block">
              <div className="absolute left-1/2 top-4 -translate-x-1/2">
                <Sparkle size={60} className="sparkle-delay-1" />
              </div>
              <div className="absolute left-[58%] top-20">
                <Sparkle size={34} className="sparkle-delay-2" />
              </div>
            </div>

            {/* Right: Image gallery */}
            <div className="md:col-span-4">
              <div className="flex items-center gap-3 md:gap-4">
                {/* Left: widest, SHORTER height to look wider */}
                <img
                  src="/images/Hero/hero2.jpg"
                  alt="Product cans on a wooden table by a window"
                  className="w-[64%] h-[220px] sm:h-[240px] md:h-[280px] lg:h-[300px] rounded-2xl object-cover object-center shadow-sm overflow-hidden"
                />

                {/* Middle: medium */}
                <img
                  src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1000&auto=format&fit=crop"
                  alt="Retro camera close-up"
                  className="w-[24%] h-[220px] sm:h-[240px] md:h-[280px] lg:h-[300px] rounded-2xl object-cover object-center shadow-sm overflow-hidden"
                />

                {/* Right: narrowest */}   
                <img
                  src="/images/Hero/hero1.jpg"
                  alt="Creative workspace with laptop and posters"
                  className="w-[12%] h-[220px] sm:h-[240px] md:h-[280px] lg:h-[300px] rounded-2xl object-cover object-center shadow-sm overflow-hidden"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Faster, smoother sparkle animation */}
      <style jsx global>{`
        @keyframes sparkleSpin {
          0%   { transform: rotate(0deg) scale(1); }
          50%  { transform: rotate(10deg) scale(1.08); }
          100% { transform: rotate(0deg) scale(1); }
        }
        @keyframes sparkleFloat {
          0%   { transform: translateY(0); }
          50%  { transform: translateY(calc(-1 * var(--float-range, 10px))); }
          100% { transform: translateY(0); }
        }
        /* Per-icon tuning: a bit faster and staggered */
        .sparkle-delay-1 {
          --float-delay: 0s;
          --spin-delay: 0s;
          --float-duration: 1.8s;  /* up/down speed */
          --spin-duration: 3.2s;   /* spin/scale speed */
          --float-range: 12px;     /* how much it moves up */
        }
        .sparkle-delay-2 {
          --float-delay: .15s;
          --spin-delay: .15s;
          --float-duration: 1.6s;
          --spin-duration: 2.8s;
          --float-range: 9px;
        }
      `}</style>
    </>
  )
}

/**
 * CSS star built with clip-path and a warm gradient.
 * Added a faster animation for a smoother effect.
 */
function Sparkle({ size = 56, className = "" }) {
  return (
    <span
      aria-hidden="true"
      className={"inline-block " + (className || "")}
      style={{
        animation: "sparkleFloat var(--float-duration, 2s) ease-in-out infinite",
        animationDelay: "var(--float-delay, 0s)",
        willChange: "transform",
        display: "inline-block",
      }}
    >
      <span
        className="block"
        style={{
          width: size,
          height: size,
          background:
            "conic-gradient(from 0deg, #ff3b2f 0%, #ff5a1f 25%, #ff7a1a 50%, #ff9a23 75%, #ff3b2f 100%)",
          filter: "drop-shadow(0 6px 10px rgba(255,90,31,0.25))",
          clipPath:
            "polygon(50% 0%, 60% 35%, 100% 50%, 60% 65%, 50% 100%, 40% 65%, 0% 50%, 40% 35%)",
          animation: "sparkleSpin var(--spin-duration, 3.2s) ease-in-out infinite",
          animationDelay: "var(--spin-delay, 0s)",
          transformOrigin: "50% 50%",
          willChange: "transform",
        }}
      />
    </span>
  )
}
