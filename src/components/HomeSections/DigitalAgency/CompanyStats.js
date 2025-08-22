'use client'
import React from 'react';
// CSS Module ko import karein
import styles from './CompanyStats.module.css';

// Stats ka data yahan rakhein taake code saaf rahe
const statsData = [
  {
    value: '36%',
    description: 'Duis aute irure dolor in reres delis henderit in volua sint our ocaecat cupidatat non proent'
  },
  {
    value: '85%',
    description: 'Duis aute irure dolor in reres delis henderit in volua sint our ocaecat cupidatat non proent'
  }
];

const bottomStat = {
  value: '27%',
  description: 'Duis aute irure dolor in reres delis henderit in volua sint our ocaecat cupidatat non proent'
};

// Main Component
const CompanyStats = () => {
  return (
    // Padding mobile ke liye thori kam kar di gayi hai
    <section className="bg-[#f0f0f0] text-black py-16 sm:py-24 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Main Grid Layout - Vertical gap mobile ke liye adjust kiya gaya hai */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-y-12 lg:gap-x-8">

          {/* === Left Column === */}
          <div className="lg:col-span-1">
            {/* Top Heading Block */}
            <div>
              {/* Font size mobile ke liye adjust kiya gaya hai */}
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-wide">
                Our Company<br/>
                Stats
              </h2>
              <p className="mt-6 text-gray-700 leading-relaxed">
                Duis aute irure dolor in reres delis henderit in volua sint our ocaecat cupidatat non proent
              </p>
            </div>

            {/* Bottom Stat Block (27%) */}
            <div className="mt-12 lg:mt-16">
              {/* Font size mobile ke liye adjust kiya gaya hai */}
              <p className={`${styles.textStroke} text-6xl sm:text-7xl lg:text-8xl font-bold`}>
                {bottomStat.value}
              </p>
              <p className="mt-4 text-gray-700 leading-relaxed">
                {bottomStat.description}
              </p>
            </div>
          </div>

          {/* === Right Column (jo khud 2 columns mein taqseem hai) === */}
          {/* Vertical gap mobile ke liye adjust kiya gaya hai */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-y-12 sm:gap-16 lg:gap-8">
            {statsData.map((stat, index) => (
              <div key={index}>
                {/* Font size mobile ke liye adjust kiya gaya hai */}
                <p className={`${styles.textStroke} text-6xl sm:text-7xl lg:text-8xl font-bold`}>
                  {stat.value}
                </p>
                <p className="mt-4 text-gray-700 leading-relaxed">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default CompanyStats;