// src/components/Dropdown/HomeDropdown.js

import Link from 'next/link';
// Portfolio wali CSS file ko import karein taake style ek jaisa rahe
import styles from './PortfolioDropdown.module.css';

// Chota sa component (*) icon ke liye
function HoverAsterisk() {
  return (
    <span 
      className={`text-white font-bold text-xl absolute left-0 top-1/2 -translate-y-1/2 ${styles.asterisk}`} 
      aria-hidden="true"
    >
      *
    </span>
  );
}

// Home ka Dropdown Component
export default function HomeDropdown({ sublinks }) {
  return (
    // Level 1 Dropdown
    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-60 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 delay-75 group-hover:delay-0 z-50">
      <div className="bg-black rounded-lg shadow-2xl p-2">
        <ul className="space-y-1">

          {sublinks.map((item, index) => (
            <li key={item.label}>
              <Link
                href={item.href}
                // Isko 'link-group' class di hai, taake icon iske hover par chale
                className="link-group relative flex items-center w-full p-2 text-white/80 hover:text-white hover:bg-white/5 transition-colors duration-200 rounded-md"
              >
                <div className="relative flex items-center pl-6">
                  {/* Agar pehla item hai, to asterisk hamesha dikhayein, warna hover par */}
                  {index === 0 ? (
                    <span className="text-white font-bold text-xl absolute left-0 top-1/2 -translate-y-1/2">*</span>
                  ) : (
                    <HoverAsterisk />
                  )}
                  <span>{item.label}</span>
                </div>
              </Link>
            </li>
          ))}

        </ul>
      </div>
    </div>
  );
}