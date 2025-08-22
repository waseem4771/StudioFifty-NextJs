



'use client'

import React from 'react';
import Link from 'next/link';
import styles from './ServicesSection.module.css';

// === DATA === (Is mein koi tabdeeli nahi)
const services = [
  {
    number: '01',
    title: 'Elegant Website Design',
    description: 'Glaebam ipsam nunc at hic reponat nam dicta lius te est iriure in aut stante inceptos scandalum germania fioniam vincere risus quia est ipsum integro aperiam.',
    href: '/services/website-design'
  },
  {
    number: '02',
    title: 'Impactful Content Writing',
    description: 'Glaebam ipsam nunc at hic reponat nam dicta lius te est iriure in aut stante inceptos scandalum germania fioniam vincere risus quia est ipsum integro aperiam.',
    href: '/services/content-writing'
  },
  {
    number: '03',
    title: 'Website Design Experts',
    description: 'Glaebam ipsam nunc at hic reponat nam dicta lius te est iriure in aut stante inceptos scandalum germania fioniam vincere risus quia est ipsum integro aperiam.',
    href: '/services/design-experts'
  }
];

const partnerLogos = [
  () => <svg width="48" height="32" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 32V0H12.5C18.5 0 22 2.5 22 8C22 13.5 18 16 13 16H8V32H0ZM8 9H13C15.5 9 17 8.5 17 6.5C17 4.5 15.5 4 13 4H8V9Z" fill="currentColor"/><path d="M26 32V0H48V4H34V14H46V18H34V28H48V32H26Z" fill="currentColor"/></svg>,
  () => <svg width="48" height="32" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16 0C7.163 0 0 7.163 0 16C0 24.837 7.163 32 16 32C24.837 32 32 24.837 32 16C32 7.163 24.837 0 16 0ZM16 28C9.373 28 4 22.627 4 16C4 9.373 9.373 4 16 4C22.627 4 28 9.373 28 16C28 22.627 22.627 28 16 28Z" fill="currentColor"/><path d="M48 16C48 24.837 40.837 32 32 32V28C38.627 28 44 22.627 44 16C44 9.373 38.627 4 32 4V0C40.837 0 48 7.163 48 16Z" fill="currentColor"/></svg>,
    () => <svg width="48" height="32" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 4H4C4 10 10 12 12 12V4ZM20 4H32V12C34 12 40 10 40 4H32V4H20Z" fill="currentColor"/><path d="M12 20H4C4 26 10 28 12 28V20ZM20 20H32V28C34 28 40 26 40 20H32V20H20Z" fill="currentColor"/><circle cx="16" cy="8" r="4" fill="currentColor"/><circle cx="16" cy="24" r="4" fill="currentColor"/><circle cx="28" cy="8" r="4" fill="currentColor"/><circle cx="28" cy="24" r="4" fill="currentColor"/></svg>,
  () => <svg width="48" height="32" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M24 0L48 16L24 32L0 16L24 0ZM24 10L10 20L24 30L38 20L24 10Z" fill="currentColor"/></svg>,
  () => <svg width="48" height="32" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16 8C20.418 8 24 11.582 24 16C24 20.418 20.418 24 16 24C11.582 24 8 20.418 8 16C8 11.582 11.582 8 16 8ZM16 4C9.373 4 4 9.373 4 16C4 22.627 9.373 28 16 28C22.627 28 28 22.627 28 16C28 9.373 22.627 4 16 4Z" fill="currentColor"/><path d="M32 8C36.418 8 40 11.582 40 16C40 20.418 36.418 24 32 24C27.582 24 24 20.418 24 16C24 11.582 27.582 8 32 8Z" fill="currentColor"/></svg>,
  () => <svg width="48" height="32" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 0H8L16 16L8 32H0L8 16L0 0Z" fill="currentColor"/><path d="M16 0H24L32 16L24 32H16L24 16L16 0Z" fill="currentColor"/><path d="M32 0H40L48 16L40 32H32L40 16L32 0Z" fill="currentColor"/></svg>,
  () => <svg width="48" height="32" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="16" cy="8" r="8" fill="currentColor"/><circle cx="32" cy="8" r="8" fill="currentColor"/><circle cx="8" cy="24" r="8" fill="currentColor"/><circle cx="24" cy="24" r="8" fill="currentColor"/><circle cx="40" cy="24" r="8" fill="currentColor"/></svg>,
  () => <svg width="48" height="32" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M24 0L0 32H12L24 12L36 32H48L24 0Z" fill="currentColor"/></svg>,
];

// === COMPONENT ===
// <-- YAHAN TABDEELI KI GAYI HAI: { showLogos = true } prop add kiya gaya hai -->
export default function ServicesSection({ showLogos = true }) {
  return (
    <section className="w-full bg-[#f0f0f0] py-20 md:py-32 text-black">
      <div className="container mx-auto px-6">
        
        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-24 md:gap-y-8">
          {services.map((service) => (
            <div key={service.number} className={styles.serviceCard}>
              <span className={styles.cardNumber}>{service.number}</span>
              <div className={styles.cardContent}>
                <h3 className="text-3xl font-extrabold leading-tight">
                  {service.title.split(' ').map((word, index) => (
                    <React.Fragment key={index}>
                      {word}
                      <br />
                    </React.Fragment>
                  ))}
                </h3>
                <p className="mt-6 text-gray-600">
                  {service.description}
                </p>
                <Link href={service.href} className={`mt-8 ${styles.readMoreLink}`}>
                  <span>READ MORE</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 12H19M19 12L12 12M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* <-- YAHAN TABDEELI KI GAYI HAI: Logos ko shart (condition) par dikhaya jayega --> */}
        {showLogos && (
          <div className="mt-20 md:mt-24">
            <div className="grid grid-cols-4 md:grid-cols-8 gap-8 items-center">
              {partnerLogos.map((Logo, index) => (
                <div key={index} className={styles.logoContainer}>
                  <Logo />
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}