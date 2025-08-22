'use client'

import { useState } from 'react';
import Link from 'next/link';

// Chevron Icon (neeche ki taraf arrow)
function ChevronDownIcon({ className }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Har ek navigation item ke liye recursive component
function MobileNavItem({ link, closeMenu }) {
  const [isOpen, setIsOpen] = useState(false);
  const hasSublinks = link.sublinks && link.sublinks.length > 0;

  if (!hasSublinks) {
    return (
      <Link href={link.href} onClick={closeMenu} className="block w-full py-3 px-4 text-left text-lg text-white/80 hover:text-white hover:bg-white/5 transition-colors">
        {link.label}
      </Link>
    );
  }

  return (
    <div className="border-b border-white/10">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center py-3 px-4 text-left text-lg text-white font-semibold hover:bg-white/5 transition-colors"
      >
        <span>{link.label}</span>
        <ChevronDownIcon className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`} />
      </button>
      
      {isOpen && (
        <div className="pl-4 border-l-2 border-white/20 bg-black/20">
          {link.sublinks.map((sublink) => (
            <MobileNavItem key={sublink.label} link={sublink} closeMenu={closeMenu} />
          ))}
        </div>
      )}
    </div>
  );
}

// YEH LINE SAB SE ZAROORI HAI: `export default MobileNavbar;`
export default function MobileNavbar({ isOpen, onClose, links }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#111111] text-white md:hidden" aria-modal="true" role="dialog">
      <div className="flex flex-col h-full">
        <div className="flex justify-end p-4">
          <button onClick={onClose} className="p-2" aria-label="Close menu">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6L18 18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        <nav className="flex-grow overflow-y-auto">
            {links.map(link => (
                <MobileNavItem key={link.label} link={link} closeMenu={onClose} />
            ))}
        </nav>
      </div>
    </div>
  );
}