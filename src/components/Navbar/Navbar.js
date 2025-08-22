

// 'use client'

// import { useState } from 'react';
// import Link from 'next/link';
// import { usePathname } from 'next/navigation';
// import styles from './navbar.module.css';

// // Components
// import HomeDropdown from '../Dropdown/HomeDropdown';
// import PagesDropdown from '../Dropdown/PagesDropdown';
// import PortfolioDropdown from '../Dropdown/PortfolioDropdown';
// import BlogDropdown from '../Dropdown/BlogDropdown';
// import SideMenu from '../SideMenu/SideMenu';
// import MobileNavbar from './MobileNavbar'; 

// // SVG Components
// function StudioLogoReal({ size = 40 }) {
//     return (
//       <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
//         <path d="M24 6L38 13L24 20L10 13L24 6Z" stroke="white" strokeWidth="1.8" strokeLinejoin="round" />
//         <path d="M24 20L38 27L24 34L10 27L24 20Z" stroke="white" strokeWidth="1.8" strokeLinejoin="round" />
//         <path d="M24 34L38 41L24 46L10 41L24 34Z" stroke="white" strokeWidth="1.8" strokeLinejoin="round" />
//         <path d="M38 13L38 27M10 27L10 41" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
//         <path d="M24 6V20M24 20V34M24 34V46" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
//       </svg>
//     )
// }
  
// function AppsIcon({ variant = 'outline', size = 28, className = '' }) {
// if (variant === 'filled') { return ( <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" > <circle cx="6" cy="6" r="2.6" /><circle cx="18" cy="6" r="2.6" /><circle cx="6" cy="18" r="2.6" /><circle cx="18" cy="18" r="2.6" /> </svg> ) }
// return ( <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" > <circle cx="6" cy="6" r="2.6" stroke="white" strokeWidth="1.5" /><circle cx="18" cy="6" r="2.6" stroke="white" strokeWidth="1.5" /><circle cx="6" cy="18" r="2.6" stroke="white" strokeWidth="1.5" /><circle cx="18" cy="18" r="2.6" stroke="white" strokeWidth="1.5" /> </svg> )
// }

// // Navigation links data
// const links = [
//   { label: 'HOME', href: '/', sublinks: [ { label: 'Main Home', href: '/' }, { label: 'Creative Agency', href: '/home/creative-agency' }, { label: 'Digital Agency', href: '/home/digital-agency' }, { label: 'Interactive Projects', href: '/home/interactive-projects' }, { label: 'Full Screen Slider', href: '/home/fullscreen-slider' }, { label: 'Thumbnail Slider', href: '/home/thumbnail-slider' }, { label: 'Fullwidth Projects', href: '/home/fullwidth-projects' }, { label: 'Portfolio Slider', href: '/home/portfolio-slider' } ] },
//   { label: 'PAGES', href: '#', sublinks: [ { label: 'About Us', href: '/about-us' }, { label: 'About Me', href: '/about-me' }, { label: 'Pricing Plans', href: '/pricing' }, { label: 'Our Services', href: '/services' }, { label: 'FAQ Page', href: '/faq' } ] },
//   { label: 'PORTFOLIO', href: '#', sublinks: [ { label: 'Portfolio Standard', href: '/portfolio-standard' }, { label: 'Portfolio Gallery', href: '/portfolio-gallery' }, { label: 'Portfolio Masonry', href: '/portfolio-masonry' }, { label: 'Portfolio Slider', href: '/portfolio-slider' }, { label: 'Layouts', href: '#', sublinks: [ { label: 'Three Columns', href: '/layouts/3-cols' }, { label: 'Four Columns', href: '/layouts/4-cols' }, { label: 'Five Columns', href: '/layouts/5-cols' }, { label: 'Six Columns', href: '/layouts/6-cols' } ] }, { label: 'Portfolio Single', href: '#', sublinks: [ { label: 'Custom Layout', href: '/single/custom' }, { label: 'Thumbnail Slider', href: '/single/thumbnail' }, { label: 'Carousel Slider', href: '/single/carousel' }, { label: 'Masonry Gallery', href: '/single/masonry' }, { label: 'Square Images', href: '/single/square' } ] } ] },
//   { label: 'BLOG', href: '#', sublinks: [ { label: 'Sidebar Right', href: '/blog/sidebar-right' }, { label: 'Sidebar Left', href: '/blog/sidebar-left' }, { label: 'Blog Grid', href: '/blog/grid' }, { label: 'Blog Single', href: '/blog/single' } ] },
//   { label: 'CONTACT', href: '/contact' },
// ];

// function isActivePath(pathname, href) {
//   if (href === '/') return pathname === '/'
//   if (href === '#') return false
//   return pathname === href || pathname.startsWith(href + '/')
// }

// export default function Navbar() {
//   const pathname = usePathname();
//   const [isSideMenuOpen, setSideMenuOpen] = useState(false);
//   const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

//   return (
//     <>
//       <header className="bg-black text-white w-full py-4 relative z-40">
//         <div className="container mx-auto flex items-center justify-between px-6 md:px-10">
//           {/* Logo */}
//           <Link href="/" className="flex items-center gap-3" aria-label="Go to home">
//             <StudioLogoReal />
//             <div className="flex flex-col leading-none">
//               <span className="font-semibold text-xs md:text-sm tracking-[0.2em]">THE STUDIO</span>
//               <span className="font-extrabold text-xl md:text-2xl tracking-wider -mt-0.5">FIFTY</span>
//             </div>
//           </Link>

//           {/* Desktop Navigation */}
//           <nav className="hidden md:flex items-center gap-8 lg:gap-12" aria-label="Primary">
//             {links.map((link) => {
//               const active = isActivePath(pathname, link.href);
//               return (
//                 <div key={link.label} className="relative group pb-4">
//                   <Link
//                     href={link.href}
//                     className={`relative inline-flex items-center justify-center px-3 py-1 ${styles.link}`}
//                     data-active={active ? 'true' : undefined}
//                     aria-current={active ? 'page' : undefined}
//                     onClick={(e) => link.sublinks && e.preventDefault()}
//                   >
//                     <span className="relative z-10 select-none font-extrabold uppercase tracking-widexs text-sm text-white/90 group-hover:text-white transition-colors duration-200 drop-shadow-[0_1px_0_rgba(0,0,0,0.6)]">
//                       {link.label}
//                     </span>
//                   </Link>
//                   {link.sublinks && link.label === 'HOME' && <HomeDropdown sublinks={link.sublinks} />}
//                   {link.sublinks && link.label === 'PAGES' && <PagesDropdown sublinks={link.sublinks} />}
//                   {link.sublinks && link.label === 'PORTFOLIO' && <PortfolioDropdown sublinks={link.sublinks} />}
//                   {link.sublinks && link.label === 'BLOG' && <BlogDropdown sublinks={link.sublinks} />}
//                 </div>
//               );
//             })}
//           </nav>

//           {/* === RIGHT SIDE ICONS (Desktop aur Mobile) === */}
//           <div className="flex items-center">
//             {/* Desktop 'Apps' Icon */}
//             <button
//               type="button"
//               onClick={() => setSideMenuOpen(true)}
//               className="group relative hidden cursor-pointer md:inline-flex items-center justify-center rounded-md p-1.5 hover:bg-white/5 transition-colors"
//               aria-label="Open side menu"
//               aria-expanded={isSideMenuOpen}
//             >
//               <span className="relative inline-block w-7 h-7">
//                 <AppsIcon variant="outline" className="absolute inset-0 transition-opacity duration-200 ease-out group-hover:opacity-0" />
//                 <AppsIcon variant="filled" className="absolute inset-0 opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-100" />
//               </span>
//             </button>
            
//             {/* Mobile Menu Icon */}
//             <button
//               type="button"
//               onClick={() => setMobileMenuOpen(true)}
//               className="group md:hidden cursor-pointer inline-flex items-center justify-center p-1.5"
//               aria-label="Open menu"
//               aria-expanded={isMobileMenuOpen}
//             >
//               <span className="relative inline-block w-7 h-7">
//                   <AppsIcon variant="outline" className="absolute inset-0 transition-opacity duration-200 ease-out group-hover:opacity-0" />
//                   <AppsIcon variant="filled" className="absolute inset-0 opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-100" />
//               </span>
//             </button>
//           </div>
//         </div>
//       </header>

//       {/* Menus */}
//       <SideMenu isOpen={isSideMenuOpen} onClose={() => setSideMenuOpen(false)} />
//       <MobileNavbar isOpen={isMobileMenuOpen} onClose={() => setMobileMenuOpen(false)} links={links} />
//     </>
//   )
// }














// 'use client'

// import { useState, useEffect } from 'react'; // useEffect import kiya hai
// import Link from 'next/link';
// import { usePathname } from 'next/navigation';
// import styles from './navbar.module.css';

// // Components
// import HomeDropdown from '../Dropdown/HomeDropdown';
// import PagesDropdown from '../Dropdown/PagesDropdown';
// import PortfolioDropdown from '../Dropdown/PortfolioDropdown';
// import BlogDropdown from '../Dropdown/BlogDropdown';
// import SideMenu from '../SideMenu/SideMenu';
// import MobileNavbar from './MobileNavbar'; 

// // SVG Components (Yeh same rahenge, no change)
// function StudioLogoReal({ size = 40 }) {
//     return (
//       <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
//         <path d="M24 6L38 13L24 20L10 13L24 6Z" stroke="white" strokeWidth="1.8" strokeLinejoin="round" />
//         <path d="M24 20L38 27L24 34L10 27L24 20Z" stroke="white" strokeWidth="1.8" strokeLinejoin="round" />
//         <path d="M24 34L38 41L24 46L10 41L24 34Z" stroke="white" strokeWidth="1.8" strokeLinejoin="round" />
//         <path d="M38 13L38 27M10 27L10 41" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
//         <path d="M24 6V20M24 20V34M24 34V46" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
//       </svg>
//     )
// }
  
// function AppsIcon({ variant = 'outline', size = 28, className = '' }) {
// if (variant === 'filled') { return ( <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" > <circle cx="6" cy="6" r="2.6" /><circle cx="18" cy="6" r="2.6" /><circle cx="6" cy="18" r="2.6" /><circle cx="18" cy="18" r="2.6" /> </svg> ) }
// return ( <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" > <circle cx="6" cy="6" r="2.6" stroke="white" strokeWidth="1.5" /><circle cx="18" cy="6" r="2.6" stroke="white" strokeWidth="1.5" /><circle cx="6" cy="18" r="2.6" stroke="white" strokeWidth="1.5" /><circle cx="18" cy="18" r="2.6" stroke="white" strokeWidth="1.5" /> </svg> )
// }

// // Navigation links data (Yeh same rahega, no change)
// const links = [
//   { label: 'HOME', href: '/', sublinks: [ { label: 'Main Home', href: '/' }, { label: 'Creative Agency', href: '/home/creative-agency' }, { label: 'Digital Agency', href: '/home/digital-agency' }, { label: 'Interactive Projects', href: '/home/interactive-projects' }, { label: 'Full Screen Slider', href: '/home/fullscreen-slider' }, { label: 'Thumbnail Slider', href: '/home/thumbnail-slider' }, { label: 'Fullwidth Projects', href: '/home/fullwidth-projects' }, { label: 'Portfolio Slider', href: '/home/portfolio-slider' } ] },
//   { label: 'PAGES', href: '#', sublinks: [ { label: 'About Us', href: '/about-us' }, { label: 'About Me', href: '/about-me' }, { label: 'Pricing Plans', href: '/pricing' }, { label: 'Our Services', href: '/services' }, { label: 'FAQ Page', href: '/faq' } ] },
//   { label: 'PORTFOLIO', href: '#', sublinks: [ { label: 'Portfolio Standard', href: '/portfolio-standard' }, { label: 'Portfolio Gallery', href: '/portfolio-gallery' }, { label: 'Portfolio Masonry', href: '/portfolio-masonry' }, { label: 'Portfolio Slider', href: '/portfolio-slider' }, { label: 'Layouts', href: '#', sublinks: [ { label: 'Three Columns', href: '/layouts/3-cols' }, { label: 'Four Columns', href: '/layouts/4-cols' }, { label: 'Five Columns', href: '/layouts/5-cols' }, { label: 'Six Columns', href: '/layouts/6-cols' } ] }, { label: 'Portfolio Single', href: '#', sublinks: [ { label: 'Custom Layout', href: '/single/custom' }, { label: 'Thumbnail Slider', href: '/single/thumbnail' }, { label: 'Carousel Slider', href: '/single/carousel' }, { label: 'Masonry Gallery', href: '/single/masonry' }, { label: 'Square Images', href: '/single/square' } ] } ] },
//   { label: 'BLOG', href: '#', sublinks: [ { label: 'Sidebar Right', href: '/blog/sidebar-right' }, { label: 'Sidebar Left', href: '/blog/sidebar-left' }, { label: 'Blog Grid', href: '/blog/grid' }, { label: 'Blog Single', href: '/blog/single' } ] },
//   { label: 'CONTACT', href: '/contact' },
// ];

// function isActivePath(pathname, href) {
//   if (href === '/') return pathname === '/'
//   if (href === '#') return false
//   return pathname === href || pathname.startsWith(href + '/')
// }

// export default function Navbar() {
//   const pathname = usePathname();
//   const [isSideMenuOpen, setSideMenuOpen] = useState(false);
//   const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

//   // === YAHAN SE CHANGES SHURU HAIN ===
//   const [isNavbarVisible, setNavbarVisible] = useState(true);
//   const [lastScrollY, setLastScrollY] = useState(0);

//   useEffect(() => {
//     const handleScroll = () => {
//       const currentScrollY = window.scrollY;
//       // Agar neeche scroll kar rahe hain aur 100px se zyada scroll kar liya hai, toh hide karo
//       if (currentScrollY > lastScrollY && currentScrollY > 100) {
//         setNavbarVisible(false);
//       } else {
//         // Warna show karo
//         setNavbarVisible(true);
//       }
//       setLastScrollY(currentScrollY);
//     };

//     window.addEventListener('scroll', handleScroll);

//     // Yeh cleanup function component ke unmount hone par event listener ko हटा dega
//     return () => {
//       window.removeEventListener('scroll', handleScroll);
//     };
//   }, [lastScrollY]);
//   // === YAHAN TAK CHANGES HAIN ===

//   return (
//     <>
//       {/* Header ki className main changes ki hain */}
//       <header 
//         className={`bg-black text-white w-full py-4 sticky top-0 z-40 transition-transform duration-300 ease-in-out ${
//           isNavbarVisible ? 'translate-y-0' : '-translate-y-full'
//         }`}
//       >
//         <div className="container mx-auto flex items-center justify-between px-6 md:px-10">
//           {/* Logo */}
//           <Link href="/" className="flex items-center gap-3" aria-label="Go to home">
//             <StudioLogoReal />
//             <div className="flex flex-col leading-none">
//               <span className="font-semibold text-xs md:text-sm tracking-[0.2em]">THE STUDIO</span>
//               <span className="font-extrabold text-xl md:text-2xl tracking-wider -mt-0.5">FIFTY</span>
//             </div>
//           </Link>

//           {/* Desktop Navigation (Same as before) */}
//           <nav className="hidden md:flex items-center gap-8 lg:gap-12" aria-label="Primary">
//             {links.map((link) => {
//               const active = isActivePath(pathname, link.href);
//               return (
//                 <div key={link.label} className="relative group pb-4">
//                   <Link
//                     href={link.href}
//                     className={`relative inline-flex items-center justify-center px-3 py-1 ${styles.link}`}
//                     data-active={active ? 'true' : undefined}
//                     aria-current={active ? 'page' : undefined}
//                     onClick={(e) => link.sublinks && e.preventDefault()}
//                   >
//                     <span className="relative z-10 select-none font-extrabold uppercase tracking-widexs text-sm text-white/90 group-hover:text-white transition-colors duration-200 drop-shadow-[0_1px_0_rgba(0,0,0,0.6)]">
//                       {link.label}
//                     </span>
//                   </Link>
//                   {link.sublinks && link.label === 'HOME' && <HomeDropdown sublinks={link.sublinks} />}
//                   {link.sublinks && link.label === 'PAGES' && <PagesDropdown sublinks={link.sublinks} />}
//                   {link.sublinks && link.label === 'PORTFOLIO' && <PortfolioDropdown sublinks={link.sublinks} />}
//                   {link.sublinks && link.label === 'BLOG' && <BlogDropdown sublinks={link.sublinks} />}
//                 </div>
//               );
//             })}
//           </nav>

//           {/* Right Side Icons (Same as before) */}
//           <div className="flex items-center">
//             <button
//               type="button"
//               onClick={() => setSideMenuOpen(true)}
//               className="group relative hidden cursor-pointer md:inline-flex items-center justify-center rounded-md p-1.5 hover:bg-white/5 transition-colors"
//               aria-label="Open side menu"
//               aria-expanded={isSideMenuOpen}
//             >
//               <span className="relative inline-block w-7 h-7">
//                 <AppsIcon variant="outline" className="absolute inset-0 transition-opacity duration-200 ease-out group-hover:opacity-0" />
//                 <AppsIcon variant="filled" className="absolute inset-0 opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-100" />
//               </span>
//             </button>
            
//             <button
//               type="button"
//               onClick={() => setMobileMenuOpen(true)}
//               className="group md:hidden cursor-pointer inline-flex items-center justify-center p-1.5"
//               aria-label="Open menu"
//               aria-expanded={isMobileMenuOpen}
//             >
//               <span className="relative inline-block w-7 h-7">
//                   <AppsIcon variant="outline" className="absolute inset-0 transition-opacity duration-200 ease-out group-hover:opacity-0" />
//                   <AppsIcon variant="filled" className="absolute inset-0 opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-100" />
//               </span>
//             </button>
//           </div>
//         </div>
//       </header>

//       {/* Menus (Same as before) */}
//       <SideMenu isOpen={isSideMenuOpen} onClose={() => setSideMenuOpen(false)} />
//       <MobileNavbar isOpen={isMobileMenuOpen} onClose={() => setMobileMenuOpen(false)} links={links} />
//     </>
//   )
// }















'use client'

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './navbar.module.css';

// Components
import HomeDropdown from '../Dropdown/HomeDropdown';
import PagesDropdown from '../Dropdown/PagesDropdown';
import PortfolioDropdown from '../Dropdown/PortfolioDropdown';
import BlogDropdown from '../Dropdown/BlogDropdown';
import SideMenu from '../SideMenu/SideMenu';
import MobileNavbar from './MobileNavbar'; 

// SVG Components (No change here)
function StudioLogoReal({ size = 40 }) {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M24 6L38 13L24 20L10 13L24 6Z" stroke="white" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M24 20L38 27L24 34L10 27L24 20Z" stroke="white" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M24 34L38 41L24 46L10 41L24 34Z" stroke="white" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M38 13L38 27M10 27L10 41" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M24 6V20M24 20V34M24 34V46" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    )
}
  
function AppsIcon({ variant = 'outline', size = 28, className = '' }) {
if (variant === 'filled') { return ( <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" > <circle cx="6" cy="6" r="2.6" /><circle cx="18" cy="6" r="2.6" /><circle cx="6" cy="18" r="2.6" /><circle cx="18" cy="18" r="2.6" /> </svg> ) }
return ( <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" > <circle cx="6" cy="6" r="2.6" stroke="white" strokeWidth="1.5" /><circle cx="18" cy="6" r="2.6" stroke="white" strokeWidth="1.5" /><circle cx="6"cy="18" r="2.6" stroke="white" strokeWidth="1.5" /><circle cx="18" cy="18" r="2.6" stroke="white" strokeWidth="1.5" /> </svg> )
}

// Navigation links data (No change here)
const links = [
    { label: 'HOME', href: '/', sublinks: [ { label: 'Main Home', href: '/' }, { label: 'Creative Agency', href: '/home/creative-agency' }, { label: 'Digital Agency', href: '/home/digital-agency' }, { label: 'Interactive Projects', href: '/home/interactive-projects' }, { label: 'Full Screen Slider', href: '/home/fullscreen-slider' }, { label: 'Thumbnail Slider', href: '/home/thumbnail-slider' }, { label: 'Fullwidth Projects', href: '/home/fullwidth-projects' }, { label: 'Portfolio Slider', href: '/home/portfolio-slider' } ] },
    { label: 'PAGES', href: '#', sublinks: [ { label: 'About Us', href: '/about-us' }, { label: 'About Me', href: '/about-me' }, { label: 'Pricing Plans', href: '/pricing' }, { label: 'Our Services', href: '/services' }, { label: 'FAQ Page', href: '/faq' } ] },
    { label: 'PORTFOLIO', href: '#', sublinks: [ { label: 'Portfolio Standard', href: '/portfolio-standard' }, { label: 'Portfolio Gallery', href: '/portfolio-gallery' }, { label: 'Portfolio Masonry', href: '/portfolio-masonry' }, { label: 'Portfolio Slider', href: '/portfolio-slider' }, { label: 'Layouts', href: '#', sublinks: [ { label: 'Three Columns', href: '/layouts/3-cols' }, { label: 'Four Columns', href: '/layouts/4-cols' }, { label: 'Five Columns', href: '/layouts/5-cols' }, { label: 'Six Columns', href: '/layouts/6-cols' } ] }, { label: 'Portfolio Single', href: '#', sublinks: [ { label: 'Custom Layout', href: '/single/custom' }, { label: 'Thumbnail Slider', href: '/single/thumbnail' }, { label: 'Carousel Slider', href: '/single/carousel' }, { label: 'Masonry Gallery', href: '/single/masonry' }, { label: 'Square Images', href: '/single/square' } ] } ] },
    { label: 'BLOG', href: '#', sublinks: [ { label: 'Sidebar Right', href: '/blog/sidebar-right' }, { label: 'Sidebar Left', href: '/blog/sidebar-left' }, { label: 'Blog Grid', href: '/blog/grid' }, { label: 'Blog Single', href: '/blog/single' } ] },
    { label: 'CONTACT', href: '/contact' },
];


// === YEH NAYA, BEHTAR FUNCTION HAI ===
// Yeh check karega ke link ya uske bachon (sublinks) main se koi active hai ya nahi
function isLinkActive(pathname, link) {
    // Agar link ke sub-links hain, to unko check karo
    if (link.sublinks) {
        // HOME ke liye special case, kyunki iska main link '/' hai aur sub-links '/home/...' hain
        if (link.label === 'HOME' && (pathname === '/' || pathname.startsWith('/home/'))) {
            return true;
        }

        // Recursive function to check all nested sublinks
        const checkSublinksRecursively = (sublinks) => {
            return sublinks.some(sublink => {
                // Check if the current sublink's href matches the start of the path
                if (sublink.href && sublink.href !== '#' && pathname.startsWith(sublink.href)) {
                    // Homepage ko sirf exact match par active karo
                    if (sublink.href === '/') {
                        return pathname === '/';
                    }
                    return true;
                }
                // Agar is sublink ke bhi aur sublinks hain, to unko bhi check karo
                if (sublink.sublinks) {
                    return checkSublinksRecursively(sublink.sublinks);
                }
                return false;
            });
        };
        return checkSublinksRecursively(link.sublinks);
    }
    
    // Agar simple link hai (jaise Contact), to direct check karo
    if (link.href === '#') return false;
    // Homepage ko sirf exact match par active karo
    if (link.href === '/') return pathname === '/';
    return pathname.startsWith(link.href);
}


export default function Navbar() {
  const pathname = usePathname();
  const [isSideMenuOpen, setSideMenuOpen] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isNavbarVisible, setNavbarVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setNavbarVisible(false);
      } else {
        setNavbarVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  return (
    <>
      <header 
        className={`bg-black text-white w-full py-4 sticky top-0 z-40 transition-transform duration-300 ease-in-out ${
          isNavbarVisible ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="container mx-auto flex items-center justify-between px-6 md:px-10">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3" aria-label="Go to home">
            <StudioLogoReal />
            <div className="flex flex-col leading-none">
              <span className="font-semibold text-xs md:text-sm tracking-[0.2em]">THE STUDIO</span>
              <span className="font-extrabold text-xl md:text-2xl tracking-wider -mt-0.5">FIFTY</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-12" aria-label="Primary">
            {links.map((link) => {
              // === YAHAN PAR HUMNE NAYA FUNCTION USE KIYA HAI ===
              const active = isLinkActive(pathname, link);
              return (
                <div key={link.label} className="relative group pb-4">
                  <Link
                    href={link.href}
                    className={`relative inline-flex items-center justify-center px-3 py-1 ${styles.link}`}
                    data-active={active ? 'true' : undefined} // Ab yeh sahi se active state set karega
                    aria-current={active ? 'page' : undefined}
                    onClick={(e) => link.sublinks && e.preventDefault()}
                  >
                    <span className="relative z-10 select-none font-extrabold uppercase tracking-widexs text-sm text-white/90 group-hover:text-white transition-colors duration-200 drop-shadow-[0_1px_0_rgba(0,0,0,0.6)]">
                      {link.label}
                    </span>
                  </Link>
                  {link.sublinks && link.label === 'HOME' && <HomeDropdown sublinks={link.sublinks} />}
                  {link.sublinks && link.label === 'PAGES' && <PagesDropdown sublinks={link.sublinks} />}
                  {link.sublinks && link.label === 'PORTFOLIO' && <PortfolioDropdown sublinks={link.sublinks} />}
                  {link.sublinks && link.label === 'BLOG' && <BlogDropdown sublinks={link.sublinks} />}
                </div>
              );
            })}
          </nav>

          {/* Right Side Icons (No change here) */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setSideMenuOpen(true)}
              className="group relative hidden cursor-pointer md:inline-flex items-center justify-center rounded-md p-1.5 hover:bg-white/5 transition-colors"
              aria-label="Open side menu"
              aria-expanded={isSideMenuOpen}
            >
              <span className="relative inline-block w-7 h-7">
                <AppsIcon variant="outline" className="absolute inset-0 transition-opacity duration-200 ease-out group-hover:opacity-0" />
                <AppsIcon variant="filled" className="absolute inset-0 opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-100" />
              </span>
            </button>
            
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="group md:hidden cursor-pointer inline-flex items-center justify-center p-1.5"
              aria-label="Open menu"
              aria-expanded={isMobileMenuOpen}
            >
              <span className="relative inline-block w-7 h-7">
                  <AppsIcon variant="outline" className="absolute inset-0 transition-opacity duration-200 ease-out group-hover:opacity-0" />
                  <AppsIcon variant="filled" className="absolute inset-0 opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-100" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Menus (No change here) */}
      <SideMenu isOpen={isSideMenuOpen} onClose={() => setSideMenuOpen(false)} />
      <MobileNavbar isOpen={isMobileMenuOpen} onClose={() => setMobileMenuOpen(false)} links={links} />
    </>
  )
}