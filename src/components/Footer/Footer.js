

'use client'

import styles from './Footer.module.css';

// Placeholder Logo SVG
function FooterLogo() {
  return (
    <div className={styles.logoContainer}>
      <svg width="140" height="140" viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <path id="circlePath" d="M 20, 70 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0" fill="transparent"/>
        </defs>
        
        {/* == FIX: Circle wala border yahan se hata diya gaya hai == */}
        
        {/* Naya, behtar 'S50' jaisa icon */}
        <g transform="translate(35, 35) scale(0.7)">
          <path d="M68.4,26.6c-2.7-3.9-6-7.2-9.8-9.8c-7.5-5-16.7-7.5-26-6.8c-9.2,0.7-18,4.1-25.3,9.8c-7.3,5.7-12.7,13.4-15.8,22.4
          c-1.3,3.9-2,8-2.3,12.1c-0.3,4.1,0,8.2,0.9,12.2c2.2,9.8,7.3,18.4,14.6,25c7.3,6.6,16.5,11,26.4,12.6c9.9,1.6,20-0.1,28.9-4.8
          c8.9-4.7,16.4-11.9,21.8-21.1" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M31.6,73.4c2.7,3.9,6,7.2,9.8,9.8c7.5,5,16.7,7.5,26,6.8c9.2-0.7,18-4.1,25.3-9.8c7.3-5.7,12.7-13.4,15.8-22.4
          c1.3-3.9,2-8,2.3-12.1c0.3-4.1,0-8.2-0.9-12.2c-2.2-9.8-7.3-18.4-14.6-25c-7.3-6.6-16.5-11-26.4-12.6c-9.9-1.6-20,0.1-28.9,4.8
          c-8.9,4.7,16.4-11.9-21.8,21.1" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
        
        <text fill="white" fontSize="14" fontFamily="sans-serif" letterSpacing="2" className={styles.rotatingText}>
          <textPath xlinkHref="#circlePath">
            • DESIGNING THE FUTURE OF YOUR BRAND
          </textPath>
        </text>
      </svg>
    </div>
  );
}

// Arrow Icon for Newsletter
function ArrowIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M7 17L17 7M17 7H8M17 7V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Main Footer Component
export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="flex flex-col md:flex-row items-start gap-12 mb-16">
          <div className="flex-shrink-0">
            <FooterLogo />
          </div>
          <div className="max-w-sm">
            <p className="tracking-[0.2em] text-neutral-400">THE STUDIO</p>
            <h2 className="text-5xl font-extrabold">FIFTY</h2>
            <p className="mt-4 text-neutral-400 leading-relaxed">
              Lorem ipsum dolor sit amet ctur idəlor thlil adipiscing elit sed consequat urna vel dui vest narel dodiyus moj.
            </p>
            <div className="mt-6 flex items-center gap-6 text-lg font-bold">
              <a href="#" className="hover:text-neutral-300">fb.</a>
              <a href="#" className="hover:text-neutral-300">in.</a>
              <a href="#" className="hover:text-neutral-300">bh.</a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-xl font-bold mb-6">Studio</h3>
            <ul className="space-y-4 text-neutral-400">
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">Pricing Plans</a></li>
              <li><a href="#" className="hover:text-white">Contact Us</a></li>
              <li><a href="#" className="hover:text-white">Our Services</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-6">Contact</h3>
            <ul className="space-y-4 text-neutral-400">
              <li>456, King Road, NY</li>
              <li><a href="mailto:studiofifty@example.com" className="hover:text-white">studiofifty@example.com</a></li>
              <li>+00 123 456 7890</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-6">Newsletter</h3>
            <form>
              <div className="relative">
                <input 
                  type="email"
                  placeholder="Your e-mail"
                  className="w-full bg-transparent border-b border-neutral-600 focus:border-white py-3 outline-none"
                />
                <button type="submit" className="absolute right-0 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white">
                  <ArrowIcon />
                </button>
              </div>
            </form>
            <p className="mt-8 text-sm text-neutral-500">© 2024, All Rights Reserved</p>
          </div>
        </div>
      </div>
    </footer>
  )
}