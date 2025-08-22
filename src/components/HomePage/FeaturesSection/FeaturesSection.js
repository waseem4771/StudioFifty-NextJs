'use client'

import Image from 'next/image'
import styles from './FeaturesSection.module.css'

// Features ka data
const featuresData = [
  {
    num: '01',
    title: 'Quality Work',
    body: 'Duis aute irure dolor ines rerepro henderit in volua sint aecat impe cupidatat nones proent',
  },
  {
    num: '02',
    title: 'Proven Results',
    body: 'Duis aute irure dolor ines rerepro henderit in volua sint aecat impe cupidatat nones proent',
  },
  {
    num: '03',
    title: 'Unique Ideas',
    body: 'Duis aute irure dolor ines rerepro henderit in volua sint aecat impe cupidatat nones proent',
  },
  {
    num: '04',
    title: 'Client Focused',
    body: 'Duis aute irure dolor ines rerepro henderit in volua sint aecat impe cupidatat nones proent',
  },
]

// Ek feature item ke liye chota component
function FeatureItem({ num, title, body, align = 'left' }) {
  const isRightAligned = align === 'right';
  
  return (
    <div className={`flex items-start gap-4 ${isRightAligned ? 'flex-row-reverse text-right' : ''}`}>
      <span className={`${styles.outlineNum} text-5xl font-bold text-neutral-300`}>{num}</span>
      <div className="flex-1">
        {/* == FIX 1: Text ka size badha diya hai == */}
        <h3 className="text-3xl font-bold text-black">{title}</h3>
        <p className="mt-2 text-lg text-neutral-600 leading-relaxed max-w-xs">
          {body}
        </p>
      </div>
    </div>
  )
}

// Main Section Component
export default function FeaturesSection() {
  return (
    // == FIX 2: Section ko aur upar kiya `-mt-32` se ==
    <section className="bg-neutral-100 py-24 sm:py-32 -mt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 items-center">
          
          {/* Left Column */}
          <div className="flex flex-col gap-12 lg:gap-16">
            <FeatureItem {...featuresData[0]} align="left" />
            <FeatureItem {...featuresData[1]} align="left" />
          </div>

          {/* Center Image */}
          <div className="relative w-full max-w-sm mx-auto aspect-[3/4] rounded-full overflow-hidden order-first lg:order-none">
            <Image
              src="/images/Feature/feature1.jpg" // Yahan apni image ka path daalein
              alt="Artistic vases with flowers"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 80vw, 384px"
            />
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-12 lg:gap-16">
            <FeatureItem {...featuresData[2]} align="right" />
            <FeatureItem {...featuresData[3]} align="right" />
          </div>
          
        </div>
      </div>
    </section>
  )
}