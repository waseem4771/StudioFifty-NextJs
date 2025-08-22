// components/ServicesGrid.js

import React from 'react';
import styles from './ServicesGrid.module.css';

// === Icon for the 'Read More' link ===
const ArrowIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M9.62012 3.95312L13.6668 7.99979L9.62012 12.0465" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M2.33325 8H13.5533" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

// === Data for all 6 service cards ===
const servicesData = [
    {
        number: '01',
        title: ['Elegant', 'Website', 'Design'],
        description: 'Glaebam ipsam nunc at hic reponat nam dicta lius te est iriure in aut stante inceptos scandalum germania fioniam vincere risus quia est ipsum integro aperiam.',
    },
    {
        number: '02',
        title: ['Artistic', 'Photo', 'Sessions'],
        description: 'Glaebam ipsam nunc at hic reponat nam dicta lius te est iriure in aut stante inceptos scandalum germania fioniam vincere risus quia est ipsum integro aperiam.',
    },
    {
        number: '03',
        title: ['Effective', 'Digital', 'Marketing'],
        description: 'Glaebam ipsam nunc at hic reponat nam dicta lius te est iriure in aut stante inceptos scandalum germania fioniam vincere risus quia est ipsum integro aperiam.',
    },
    {
        number: '04',
        title: ['Candid', 'Moments', 'Capturing'],
        description: 'Glaebam ipsam nunc at hic reponat nam dicta lius te est iriure in aut stante inceptos scandalum germania fioniam vincere risus quia est ipsum integro aperiam.',
    },
    {
        number: '05',
        title: ['Impactful', 'Content', 'Writing'],
        description: 'Glaebam ipsam nunc at hic reponat nam dicta lius te est iriure in aut stante inceptos scandalum germania fioniam vincere risus quia est ipsum integro aperiam.',
    },
    {
        number: '06',
        title: ['Website', 'Design', 'Experts'],
        description: 'Glaebam ipsam nunc at hic reponat nam dicta lius te est iriure in aut stante inceptos scandalum germania fioniam vincere risus quia est ipsum integro aperiam.',
    },
];

// === Main Component ===
export default function ServicesGrid() {
  return (
    <section className="w-full bg-[#f0f0f0] py-24 sm:py-32">
      <div className="container mx-auto max-w-7xl px-6 lg:px-8">
        {/* CHANGE: Vertical gap (gap-y) ko 20 se barha kar 28 kar diya hai */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-28">
          
          {servicesData.map((service) => (
            <div key={service.number} className="relative">
              
              <div className={styles.backgroundNumber}>{service.number}</div>
              
              <div className="relative z-10">
                <h3 className="text-3xl font-bold text-black tracking-tighter leading-tight">
                  {service.title.map((line, index) => (
                    <React.Fragment key={index}>
                      {line}
                      <br />
                    </React.Fragment>
                  ))}
                </h3>
                
                <p className="mt-6 text-gray-600 leading-relaxed">
                  {service.description}
                </p>
                
                <a href="#" className={styles.readMoreLink}>
                  READ MORE
                  <span className={styles.arrowIcon}>
                    <ArrowIcon />
                  </span>
                </a>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}