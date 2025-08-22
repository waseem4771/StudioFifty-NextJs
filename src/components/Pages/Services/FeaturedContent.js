import React from 'react';
import Image from 'next/image';

// Main Featured Content Component
export default function FeaturedContent() {
  
  // Data for the cards
  const contentCards = [
    {
      title: ['Brand', 'Builders'],
      description: 'Duis aute ire dolor in rere henderit in volua sint ocaecat cupidatat non.',
    },
    {
      title: ['Digital', 'Experts'],
      description: 'Duis aute ire dolor in rere henderit in volua sint ocaecat cupidatat non.',
    },
  ];

  return (
    // Section ki top padding hata di hai
    <section className="w-full bg-[#f0f0f0] pb-24 sm:pb-32">
      <div className="container mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Main Grid: 4 columns, using only 3 */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

          {/* Card 1: Brand Builders */}
          <div className="bg-white p-8 lg:p-10 rounded-3xl flex flex-col justify-end h-[450px]">
            <div>
              <h3 className="text-4xl font-bold text-black tracking-tighter leading-none">
                {contentCards[0].title.map((line, index) => (
                  <React.Fragment key={index}>{line}<br /></React.Fragment>
                ))}
              </h3>
              <p className="mt-5 text-gray-600 leading-relaxed">
                {contentCards[0].description}
              </p>
            </div>
          </div>

          {/* Card 2: Center Image */}
          <div className="relative w-full h-[450px] rounded-3xl overflow-hidden">
            <Image
              src="/images/Testimonial/testamonial3.jpg" // Add your image path here
              alt="Red abstract shapes"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 33vw"
            />
          </div>

          {/* Card 3: Digital Experts */}
          <div className="bg-white p-8 lg:p-10 rounded-3xl flex flex-col justify-end h-[450px]">
            <div>
              <h3 className="text-4xl font-bold text-black tracking-tighter leading-none">
                {contentCards[1].title.map((line, index) => (
                  <React.Fragment key={index}>{line}<br /></React.Fragment>
                ))}
              </h3>
              <p className="mt-5 text-gray-600 leading-relaxed">
                {contentCards[1].description}
              </p>
            </div>
          </div>
          
          {/* 4th column will be empty here */}

        </div>

        {/* === Bottom Image === */}
        <div className="mt-8 flex justify-start">
            {/* Width ko aur chota kar diya hai (lg:w-1/4) */}
            <div className="relative w-full lg:w-1/4 h-64 rounded-3xl overflow-hidden">
                <Image
                    src="/images/Testimonial/testamonial2.jpg" // Add your image path here
                    alt="Person with a football"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 25vw"
                />
            </div>
        </div>

      </div>
    </section>
  );
}