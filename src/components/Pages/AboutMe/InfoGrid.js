


'use client'

import React from 'react';
import styles from './InfoGrid.module.css'; // CSS Module ko import karein

// Section ka data
const infoItems = [
  {
    number: '01.',
    title: 'About Me',
    description: 'Duis aute irure dolor in rere henderit in volua sint ocaecat cupidatat non proent sun irem frinilla massa dignissim manesi relodis keval'
  },
  {
    number: '02.',
    title: 'My Journey',
    description: 'Duis aute irure dolor in rere henderit in volua sint ocaecat cupidatat non proent sun irem frinilla massa dignissim manesi relodis keval'
  },
  {
    number: '03.',
    title: 'My Approach',
    description: 'Duis aute irure dolor in rere henderit in volua sint ocaecat cupidatat non proent sun irem frinilla massa dignissim manesi relodis keval'
  },
  {
    number: '04.',
    title: 'My Education',
    description: 'Duis aute irure dolor in rere henderit in volua sint ocaecat cupidatat non proent sun irem frinilla massa dignissim manesi relodis keval'
  }
];

export default function InfoGrid() {
  return (
    // CHANGE: Section ko aur opar karne ke liye vertical padding kam kar di hai
    // py-12 md:py-16  -->  py-8 md:py-12
    <section className="w-full bg-[#f0f0f0] py-8 md:py-12 text-black">
      
      <div className="container mx-auto px-8 md:px-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-16">
          
          {infoItems.map((item) => (
            <div key={item.number}>
              <div className="flex items-center gap-x-4">
                <span className={styles.outlineNumber}>{item.number}</span>
                <h2 className="text-3xl font-extrabold">{item.title}</h2>
              </div>
              
              <p className="mt-4 text-gray-600 max-w-md">
                {item.description}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}