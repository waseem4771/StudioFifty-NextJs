




'use client'

import Image from 'next/image'
import styles from './ServicesSection.module.css'

// Services ka data
const services = [
  {
    id: '01',
    title: 'Web & Hosting',
    body: 'Fusce accumsan tincidunt erat allis risus ullamcorper euoled vehicula massa a massa cursus bibendum accumsan tincidunt erat allis risus ullamcorper euoled massa.',
    img: '/images/Service/service1.jpg',
  },
  {
    id: '02',
    title: 'Photo & Video',
    body: 'Fusce accumsan tincidunt erat allis risus ullamcorper euoled vehicula massa a massa cursus bibendum accumsan tincidunt erat allis risus ullamcorper euoled massa.',
    img: '/images/Service/service3.jpg',
  },
  {
    id: '03',
    title: 'Logo & Branding',
    body: 'Fusce accumsan tincidunt erat allis risus ullamcorper euoled vehicula massa a massa cursus bibendum accumsan tincidunt erat allis risus ullamcorper euoled massa.',
    img: '/images/Service/service2.jpg',
  },
]

// Service Card component
function ServiceCard({ service, className = '' }) {
  return (
    // == FIX 2: Poore card par patla safed border laga diya hai ==
    <div className={`relative w-full h-full rounded-3xl border border-white/20 ${className}`}>
      
      <div className={`absolute inset-0 ${styles.customClipPath}`}>
        <Image
          src={service.img}
          alt={service.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 z-10">
        {/* == FIX 1: Text box ka background 'bg-black' kar diya hai == */}
        <div className="relative bg-black rounded-2xl p-6 pt-10">
          <div className="absolute -top-4 left-6 bg-black px-4 py-1.5 rounded-t-lg">
            <span className="font-mono text-sm tracking-wider text-neutral-400">[{service.id}]</span>
          </div>
          <h3 className="text-3xl font-bold text-white">{service.title}</h3>
          <p className="mt-4 text-neutral-400 leading-relaxed">
            {service.body}
          </p>
        </div>
      </div>
    </div>
  )
}

// Main Section Component
export default function ServicesSection() {
  return (
    <section className="bg-black text-white py-24 sm:py-32 overflow-hidden -mt-20">
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-x-12">
          <div className="max-w-xl mb-16 lg:mb-0 lg:pt-16 lg:col-span-1">
            <h2 className={`${styles.outlineText} text-7xl sm:text-8xl font-black`}>WHAT</h2>
            <div className="flex items-end gap-4 -mt-2">
              <h2 className="text-7xl sm:text-8xl font-black text-gray-300">CAN</h2>
              <p className="text-2xl sm:text-3xl font-bold pb-2">DO FOR YOU?</p>
            </div>
            <h2 className="text-7xl sm:text-8xl font-black text-gray-300 -mt-2">WE</h2>
          </div>
          <div className="flex flex-col md:flex-row items-start gap-8 lg:col-span-4">
             <div className="w-full md:w-1/3 h-[550px] mt-16 md:mt-32">
                <ServiceCard service={services[0]} />
             </div>
             <div className="w-full md:w-1/3 h-[550px] mt-8 md:mt-16">
                <ServiceCard service={services[1]} />
             </div>
             <div className="w-full md:w-1/3 h-[550px] mt-0">
                <ServiceCard service={services[2]} />
             </div>
          </div>
        </div>
      </div>
    </section>
  )
}