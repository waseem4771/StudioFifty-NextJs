









// components/PhotoGallery.js
'use client';

import Image from 'next/image';
import Link from 'next/link';

const portfolioItems = [
    { id: 1, imageSrc: '/images/AboutMe/aboutme2.jpg', title: 'Infinite Canvas', tags: ['Branding', 'Design'] },
    { id: 2, imageSrc: '/images/AboutMe/aboutme1.jpg', title: 'Prime Insights', tags: ['Design', 'Printing'] },
    { id: 3, imageSrc: '/images/AboutMe/award1.jpg', title: 'Elysian Fields', tags: ['Branding', 'Printing'] },
    { id: 4, imageSrc: '/images/AboutUs/about1.jpg', title: 'Prism Studios', tags: ['Branding', 'Design'] },
    { id: 5, imageSrc: '/images/AboutMe/award2.jpg', title: 'Summit Labs', tags: ['Design', 'Printing'] },
    { id: 6, imageSrc: '/images/AboutUs/about3.jpg', title: 'Cosmic Pulse', tags: ['Branding', 'Printing'] },
    { id: 7, imageSrc: '/images/AboutUs/about2.jpg', title: 'Nebula Works', tags: ['Branding', 'Design'] },
    { id: 8, imageSrc: '/images/AboutUs/about4.jpg', title: 'Vertex Drift', tags: ['Design', 'Printing'] },
    { id: 9, imageSrc: '/images/Feature/feature1.jpg', title: 'New Item 1', tags: ['Branding'] },
    { id: 10, imageSrc: '/images/Feature/feature2.jpg', title: 'New Item 2', tags: ['Design'] },
];

export default function PhotoGallery() {
  return (
    <section className="bg-[#f0f0f0] pt-10 pb-16 px-4 sm:px-6 lg:px-8"> {/* Changed py-16 to pt-10 pb-16 */}
      <div className="container mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {portfolioItems.map((item, index) => (
            <Link 
              href="#" 
              key={item.id} 
              className="group block"
              aria-label={`View ${item.title} project`}
            >
              <div className="relative overflow-hidden rounded-3xl aspect-[3/4] bg-gray-200">
                <Image
                  src={item.imageSrc}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-all duration-300 ease-in-out group-hover:blur-[1px]"
                  priority={index < 4}
                  onError={(e) => {
                    e.currentTarget.src = '/images/fallback.jpg';
                    e.currentTarget.onerror = null;
                  }}
                />

                <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-white text-2xl font-bold">{item.title}</h3>
                    <p className="text-gray-300 mt-1 text-sm">{item.tags.join(' • ')}</p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}