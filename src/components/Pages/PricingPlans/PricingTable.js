


// components/PricingTable.js

import React from 'react';
import styles from './Pricing.module.css';

// === SVG Icons ===
const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ArrowIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 19L19 5M19 5H5M19 5V19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

// === Pricing Plans ka Data ===
const plans = [
  { name: 'Begginer', price: '249', features: ['Cooperative Method', 'Milestone Payments', 'Cloud Storage', 'Expert Consultation', 'Exclusive Benefits'], isPopular: false },
  { name: 'Standard', price: '495', features: ['Automated Workflows', 'Milestone Payments', 'Priority Support', 'Proactive Monitoring', 'Dedicated Account'], isPopular: true },
  { name: 'Premium', price: '785', features: ['Seamless Integration', 'Intuitive Interface', 'Customizable Options', 'Automated Workflows', 'Expert Guidance'], isPopular: false }
];

// === Main Component ===
export default function PricingTable() {
  return (
    <section className="w-full bg-[#f0f0f0] py-20 md:py-28">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-center">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`${styles.pricingCard} ${plan.isPopular ? styles.popularCard : ''}`}
            >
              <div className={styles.cardWrapper}>
                
                {/* Top Section (White) */}
                <div className={styles.topSection}>
                  <p className="text-gray-500">monthly</p>
                  <p className="text-6xl font-extrabold mt-2">
                    <span className="align-top text-4xl mr-1">$</span>
                    {plan.price}
                  </p>
                  <ul className="space-y-4 mt-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <CheckIcon />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Section (Black) */}
                <div className={styles.bottomSection}>
                   <h4 className="text-2xl font-bold text-white">Order Now</h4>
                   {plan.isPopular && (
                     <span className={styles.popularText}>POPULAR</span>
                   )}
                </div>

                {/* Pill aur Button ab alag se hain taaki clip-path se na katein */}
                <div className={`${styles.planPill} ${plan.isPopular ? styles.popularPill : ''}`}>
                  {plan.name}
                </div>
                <div className={styles.orderButton} aria-label={`Order the ${plan.name} plan`}>
                  <ArrowIcon />
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}