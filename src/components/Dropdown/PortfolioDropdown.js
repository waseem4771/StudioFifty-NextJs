// src/components/Dropdown/PortfolioDropdown.js
'use client'
import Link from 'next/link';
// CSS module ko import karein
import styles from './PortfolioDropdown.module.css';

// Chota sa component (*) icon ke liye
function HoverAsterisk() {
  return (
    <span className={`text-white font-bold text-xl absolute left-0 top-1/2 -translate-y-1/2 ${styles.asterisk}`} aria-hidden="true">*</span>
  );
}

// Chota sa component (>) arrow icon ke liye
function RightArrowIcon() {
  return (
    <svg className="h-4 w-4 text-white/50 ml-auto" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
    </svg>
  );
}

// Main Portfolio Dropdown Component (Final, Working Version)
export default function PortfolioDropdown({ sublinks }) {
  return (
    // Level 1 Dropdown
    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-60 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 delay-75 group-hover:delay-0 z-50">
      <div className="bg-black rounded-lg shadow-2xl p-2">
        <ul className="space-y-1">

          {sublinks.map((level1Item) => (
            // YEH SAB SE AHEM HAI: Har list item ko ek custom class di hai
            <li key={level1Item.label} className={`relative ${styles.level1Item}`}>
              
              <Link
                href={level1Item.href}
                // link ko alag se 'link-group' class di hai (*) ke liye
                className="link-group flex items-center justify-between w-full p-2 text-white/80 hover:text-white hover:bg-white/5 transition-colors duration-200 rounded-md"
              >
                <div className="relative flex items-center pl-6">
                  <HoverAsterisk />
                  <span>{level1Item.label}</span>
                </div>
                {level1Item.sublinks && <RightArrowIcon />}
              </Link>

              {/* LEVEL 2 DROPDOWN (Side wala menu) */}
              {level1Item.sublinks && (
                // Isko bhi ek custom class di hai
                <div className={styles.sideMenu}>
                  <div className="w-60 p-2 bg-black rounded-lg shadow-2xl">
                    <ul className="space-y-1">
                      {level1Item.sublinks.map((level2Item) => (
                        <li key={level2Item.label}>
                          <Link
                            href={level2Item.href}
                            // Yeh bhi 'link-group' hai
                            className="link-group relative flex items-center w-full p-2 pl-8 text-white/80 hover:text-white hover:bg-white/5 transition-colors duration-200 rounded-md"
                          >
                            <HoverAsterisk />
                            <span>{level2Item.label}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}








