// components/Features.js

import React from 'react';
import Image from 'next/image';

// Teen-column section ke liye data
const servicesData = [
  {
    number: '01',
    title: 'Strategy',
    description: 'Duis aute irure dolor in rere henderit in volua sint ocaecat cupidatat non proent sun irem frinilla massa dignissim oner manis denis'
  },
  {
    number: '02',
    title: 'Research',
    description: 'Duis aute irure dolor in rere henderit in volua sint ocaecat cupidatat non proent sun irem frinilla massa dignissim oner manis denis'
  },
  {
    number: '03',
    title: 'Design & Dev',
    description: 'Duis aute irure dolor in rere henderit in volua sint ocaecat cupidatat non proent sun irem frinilla massa dignissim oner manis denis'
  }
];

export default function Features() {
  return (
    // Step 2: Section ki top padding kam kar di gayi hai (py-24 se pt-8 pb-24)
    <section className="bg-[#f8f9fa] pt-8 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">

        {/* === Section 1: Do Images === */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* === Image 1 Container === */}
          {/* Step 1: Container ki height ko h-[500px] se mamooli kam karke h-[480px] kar diya gaya hai */}
          <div className="relative w-full h-[480px] overflow-hidden rounded-2xl">
            <Image
              src="/images/Service/service2.jpg"
              alt="Two women leaning against a wall"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* === Image 2 Container === */}
          {/* Step 1: Container ki height ko h-[500px] se mamooli kam karke h-[480px] kar diya gaya hai */}
          <div className="relative w-full h-[480px] overflow-hidden rounded-2xl">
            <Image
              src="/images/Service/service3.jpg"
              alt="Yellow plastic bags floating on a balcony with a sea view"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* === Section 2: Teen Columns Services === */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
          {servicesData.map((service) => (
            <div key={service.number}>
              {/* Numbered Title */}
              <h3 className="text-2xl">
                <span className="font-light text-gray-500">{service.number}.</span>
                <span className="font-bold text-black ml-2">{service.title}</span>
              </h3>
              {/* Description */}
              <p className="mt-4 text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}