'use client'

// Is line se hum custom CSS file ko import kar rahe hain
import styles from './TeamSection.module.css'

export default function TeamSection() {
  return (
    // Yahan negative margin (-mt-16) add kiya hai section ko upar karne ke liye
    <section className="w-full bg-[#EFEFEF] -mt-16 md:-mt-20 py-20 md:py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Paragraph Text with Animation */}
          <div className={`max-w-md ${styles.staggerIn}`}>
            <p className="text-lg text-neutral-600 leading-8">
              Bellentesque in tempus sem consectetur venenatis urna morbi vitaela
              volutpat metus integer finibus risus mi sed gravida nisi lobortis at proin
              lacinia ex nec enim bibendum maheswer locakals sasulral
            </p>
          </div>

          {/* Right Column: Styled Heading with Animation */}
          <div
            className={`relative ${styles.staggerIn}`}
            style={{ '--delay': '150ms' }} // Animation mein thoda sa delay
          >
            
            {/* MEET THE CREW (Ye text doosre text ke upar ayega) */}
            <div className="absolute top-1/2 -translate-y-1/2 left-0 md:left-4 z-10">
              <h3 className="text-3xl md:text-4xl font-extrabold text-black tracking-tight">MEET THE</h3>
              <h3 className="text-3xl md:text-4xl font-extrabold text-black tracking-tight">CREW</h3>
            </div>
            
            {/* TEAM OF & EXPERTS */}
            <div className="text-right">
              {/* "TEAM OF" - Is par custom CSS lagegi */}
              <h2 className={`${styles.outlineText} text-7xl md:text-8xl font-extrabold leading-none`}>
                TEAM OF
              </h2>
              
              {/* "EXPERTS" - Ye thoda upar khisak kar overlap karega */}
              <h2 className="text-8xl md:text-[130px] font-extrabold text-gray-300 -mt-8 md:-mt-12 leading-none">
                EXPERTS
              </h2>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}