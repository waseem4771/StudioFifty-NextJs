'use client'

import styles from './SelectedDesign.module.css'

export default function SelectedDesign() {
  return (
    <section className="w-full bg-[#EFEFEF]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        {/* Left (titles) + Right (paragraph) */}
        <div className="grid grid-cols-1 xl:grid-cols-[0.62fr_1fr] gap-12 xl:gap-16 items-start">
          {/* Left: Big titles + small label on the right */}
          <div className="w-full">
            <div className="grid grid-cols-[1fr_auto] gap-8 items-end">
              <div>
                {/* SELECTED — animated gradient + glow */}
                <h2
                  className={[
                    styles.outlineWhiteFillBlack,
                    'uppercase font-black leading-[0.92] tracking-[0.02em]',
                    'text-[54px] sm:text-[78px] md:text-[100px] lg:text-[118px] xl:text-[126px]',
                  ].join(' ')}
                >
                  SELECTED
                </h2>

                {/* DESIGN — animated gradient + glow */}
                <h3
                  className={[
                    'uppercase font-black leading-[0.92] tracking-[0.02em] text-[#CFCFCF]',
                    'text-[54px] sm:text-[78px] md:text-[100px] lg:text-[118px] xl:text-[126px]',
                    'mt-2',
                  ].join(' ')}
                >
                  DESIGN
                </h3>

                {/* If you prefer the original look:
                    - Replace styles.gradText/styles.glowShadow with styles.outlineTitle on SELECTED
                    - Add 'text-[#CFCFCF]' on DESIGN to make it solid light gray
                */}
              </div>

              {/* FEATURED PROJECTS — stacked small label */}
              <div className="self-start translate-y-1">
                <p className="uppercase font-black text-neutral-900 tracking-[0.08em] text-base sm:text-lg md:text-xl leading-tight">
                  Featured
                  <br />
                  Projects
                </p>
              </div>
            </div>
          </div>

          {/* Right: paragraph */}
          <div className="w-full">
            <p className="text-neutral-700 text-[15px] sm:text-base leading-8 max-w-[640px]">
              Bellentesque in tempus sem consectetur venenatis urna morbi vitaela
              volutpat metus integer finibus risus mi sed gravida nisi lobortis at proin
              lacinia ex nec enim bibendum maheswer locakals sasulral
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
