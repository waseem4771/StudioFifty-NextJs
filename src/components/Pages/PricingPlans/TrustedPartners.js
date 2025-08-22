// // components/TrustedPartners.js

// import React from 'react';
// import styles from './TrustedPartners.module.css';

// // === ICONS (Defined in the same file as requested) ===

// const ArrowIcon = () => (
//     <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
//       <path d="M9.62012 3.95312L13.6668 7.99979L9.62012 12.0465" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
//       <path d="M2.33325 8H13.5533" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
//     </svg>
// );

// // All 12 logos defined as components
// const Logo1 = ({ className }) => (
//   <svg className={className} viewBox="0 0 48 27" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.384 0.999999C12.384 0.999999 7.104 1.28 5.376 6.12C3.648 10.96 5.664 27 5.664 27H11.568C11.568 27 12.816 12.6 15.36 10.2C17.904 7.8 21.6 8.52 21.6 8.52V2.16C21.6 2.16 16.512 0.839999 12.384 0.999999Z" fill="currentColor"/><path d="M26.4 8.52C26.4 8.52 29.568 7.32 32.544 9.84C35.52 12.36 34.56 27 34.56 27H40.272C40.272 27 42.624 10.92 39.36 6.12C36.096 1.32 30.72 1.08 30.72 1.08L30.144 8.64H26.4V8.52Z" fill="currentColor"/><path d="M48 26.28C47.28 26.28 46.8 25.8 46.8 25.08C46.8 24.36 47.28 23.88 48 23.88C48.72 23.88 49.2 24.36 49.2 25.08C49.2 25.8 48.72 26.28 48 26.28" fill="currentColor"/></svg>
// );
// const Logo2 = ({ className }) => (
//   <svg className={className} viewBox="0 0 42 34" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M26.5132 18.0003C25.0002 21.8333 22.0252 28.5 24.5002 32.5C27.5002 37.5 35.0002 35.5 38.0002 31C41.0002 26.5 38.1672 18.8333 34.5002 16.5C30.8332 14.1667 25.0002 15.5 26.5132 18.0003Z" fill="currentColor"/><path d="M15.4868 15.9997C16.9998 12.1667 19.9748 5.5 17.4998 1.5C14.4998 -3.5 6.99976 -1.5 3.99976 3C0.999756 7.5 3.83276 15.1667 7.49976 17.5C11.1668 19.8333 16.9998 18.5 15.4868 15.9997Z" fill="currentColor"/><path d="M13.5 18.8C16 17.5 23 13.5 28 15.5C32.5 17.5 29 25 24.5 26.5C18.5 28.5 13 24 13.5 18.8Z" fill="currentColor"/></svg>
// );
// const Logo3 = ({ className }) => (
//   <svg className={className} viewBox="0 0 45 28" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="4.5" cy="4.5" r="4.5" fill="currentColor"/><circle cx="22.5" cy="4.5" r="4.5" fill="currentColor"/><circle cx="40.5" cy="4.5" r="4.5" fill="currentColor"/><circle cx="4.5" cy="23.5" r="4.5" fill="currentColor"/><circle cx="22.5" cy="23.5" r="4.5" fill="currentColor"/><circle cx="40.5" cy="23.5" r="4.5" fill="currentColor"/><path d="M9 14C13.5 14 18 14 22.5 14C27 14 31.5 14 36 14" stroke="currentColor" strokeWidth="3"/></svg>
// );
// const Logo4 = ({ className }) => (
//   <svg className={className} viewBox="0 0 47 42" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M23.1429 0L0 12.5V37.5L23.1429 42L47 28V3L23.1429 0Z" fill="currentColor"/><path d="M23.5 21L0 8V33L23.5 42V21Z" fill="#fff"/><path d="M23.5 21L47 7V32L23.5 42V21Z" fill="#C4C4C4"/><path d="M23.5 21L47 7L23.5 0L0 8L23.5 21Z" fill="#fff"/></svg>
// );
// const Logo5 = ({ className }) => (
//   <svg className={className} viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" clipRule="evenodd" d="M18 9C18 4.02944 13.9706 0 9 0C4.02944 0 0 4.02944 0 9C0 13.9706 4.02944 18 9 18C13.9706 18 18 13.9706 18 9ZM9 14C11.7614 14 14 11.7614 14 9C14 6.23858 11.7614 4 9 4C6.23858 4 4 6.23858 4 9C4 11.7614 6.23858 14 9 14Z" fill="currentColor"/><path fillRule="evenodd" clipRule="evenodd" d="M46 9C46 4.02944 41.9706 0 37 0C32.0294 0 28 4.02944 28 9C28 13.9706 32.0294 18 37 18C41.9706 18 46 13.9706 46 9ZM37 14C39.7614 14 42 11.7614 42 9C42 6.23858 39.7614 4 37 4C34.2386 4 32 6.23858 32 9C32 11.7614 34.2386 14 37 14Z" fill="currentColor"/><path fillRule="evenodd" clipRule="evenodd" d="M18 37C18 32.0294 13.9706 28 9 28C4.02944 28 0 32.0294 0 37C0 41.9706 4.02944 46 9 46C13.9706 46 18 41.9706 18 37ZM9 42C11.7614 42 14 39.7614 14 37C14 34.2386 11.7614 32 9 32C6.23858 32 4 34.2386 4 37C4 39.7614 6.23858 42 9 42Z" fill="currentColor"/><path d="M28 37C28 41.9706 32.0294 46 37 46C41.9706 46 46 41.9706 46 37C46 32.0294 41.9706 28 37 28C32.0294 28 28 32.0294 28 37ZM37 32C34.2386 32 32 34.2386 32 37C32 39.7614 34.2386 42 37 42C39.7614 42 42 39.7614 42 37C42 34.2386 39.7614 32 37 32Z" fill="currentColor"/></svg>
// );
// const Logo6 = ({ className }) => (
//   <svg className={className} viewBox="0 0 54 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 28V0H6V22C6 22 6 15.5 10.5 15.5C15 15.5 15 22 15 22V0H21V22C21 22 21 15.5 25.5 15.5C30 15.5 30 22 30 22V0H36V22C36 22 36 15.5 40.5 15.5C45 15.5 45 22 45 22V0H51V28H45C45 28 45 23.5 40.5 23.5C36 23.5 36 28 36 28H30C30 28 30 23.5 25.5 23.5C21 23.5 21 28 21 28H15C15 28 15 23.5 10.5 23.5C6 23.5 6 28 6 28H0Z" fill="currentColor"/></svg>
// );
// const Logo7 = ({ className }) => (
//   <svg className={className} viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="6" cy="6" r="6" fill="currentColor"/><circle cx="22" cy="6" r="6" fill="currentColor"/><circle cx="38" cy="6" r="6" fill="currentColor"/><circle cx="6" cy="22" r="6" fill="currentColor"/><circle cx="22" cy="22" r="6" fill="currentColor"/><circle cx="6" cy="38" r="6" fill="currentColor"/></svg>
// );
// const Logo8 = ({ className }) => (
//   <svg className={className} viewBox="0 0 49 43" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M24.5 0L48.3157 42.75H0.684308L24.5 0Z" fill="currentColor"/><path d="M24.5 11.25L18.25 22.5L24.5 33.75L30.75 22.5L24.5 11.25Z" fill="#C4C4C4"/><path d="M12.5 28.5L18.25 22.5L24.5 28.5L18.75 34.5L12.5 28.5Z" fill="#C4C4C4"/><path d="M36.5 28.5L30.75 22.5L24.5 28.5L30.25 34.5L36.5 28.5Z" fill="#C4C4C4"/></svg>
// );
// const Logo9 = ({ className }) => (
//   <svg className={className} viewBox="0 0 51 44" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M25.5 0L31.5269 16.5H49.3347L34.4039 26.6875L40.4308 42.5L25.5 32.3125L10.5692 42.5L16.5961 26.6875L1.66533 16.5H19.4731L25.5 0Z" fill="currentColor"/></svg>
// );
// const Logo10 = ({ className }) => (
//   <svg className={className} viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22 0L44 22L22 44L0 22L22 0Z" fill="currentColor"/><path d="M22 10.833L33.167 22L22 33.167L10.833 22L22 10.833Z" stroke="#F0F0F0" strokeWidth="3"/><circle cx="6" cy="6" r="3" fill="#F0F0F0"/><circle cx="38" cy="6" r="3" fill="#F0F0F0"/><circle cx="6" cy="38" r="3" fill="#F0F0F0"/><circle cx="38" cy="38" r="3" fill="#F0F0F0"/></svg>
// );
// const Logo11 = ({ className }) => (
//   <svg className={className} viewBox="0 0 45 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 10C0 4.47715 4.47715 0 10 0H35C40.5228 0 45 4.47715 45 10V10H10C4.47715 10 0 14.4772 0 20V10Z" fill="currentColor"/><path d="M0 30C0 24.4772 4.47715 20 10 20H45V30C45 35.5228 40.5228 40 35 40H10C4.47715 40 0 35.5228 0 30Z" fill="currentColor"/></svg>
// );
// const Logo12 = ({ className }) => (
//   <svg className={className} viewBox="0 0 49 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M24.5 0C28.9183 0 32.5 3.58172 32.5 8C32.5 12.4183 28.9183 16 24.5 16C20.0817 16 16.5 12.4183 16.5 8C16.5 3.58172 20.0817 0 24.5 0Z" transform="rotate(30 24.5 0)" fill="currentColor"/><path d="M37.7846 6.33975C42.2029 6.33975 45.7846 9.92147 45.7846 14.3397C45.7846 18.758 42.2029 22.3397 37.7846 22.3397C33.3663 22.3397 29.7846 18.758 29.7846 14.3397C29.7846 9.92147 33.3663 6.33975 37.7846 6.33975Z" transform="rotate(60 37.7846 6.33975)" fill="currentColor"/><path d="M48 24C48 28.4183 44.4183 32 40 32C35.5817 32 32 28.4183 32 24C32 19.5817 35.5817 16 40 16C44.4183 16 48 19.5817 48 24Z" transform="rotate(90 48 24)" fill="currentColor"/><path d="M41.6603 37.7846C46.0785 37.7846 49.6603 41.3663 49.6603 45.7846C49.6603 50.2029 46.0785 53.7846 41.6603 53.7846C37.242 53.7846 33.6603 50.2029 33.6603 45.7846C33.6603 41.3663 37.242 37.7846 41.6603 37.7846Z" transform="rotate(120 41.6603 37.7846)" fill="currentColor"/><path d="M24 32C28.4183 32 32 35.5817 32 40C32 44.4183 28.4183 48 24 48C19.5817 48 16 44.4183 16 40C16 35.5817 19.5817 32 24 32Z" transform="rotate(-150 24 32)" fill="currentColor"/><path d="M7.33975 29.7846C11.758 29.7846 15.3397 33.3663 15.3397 37.7846C15.3397 42.2029 11.758 45.7846 7.33975 45.7846C2.92147 45.7846 -0.660254 42.2029 -0.660254 37.7846C-0.660254 33.3663 2.92147 29.7846 7.33975 29.7846Z" transform="rotate(-120 7.33975 29.7846)" fill="currentColor"/><path d="M0 16C4.41828 16 8 19.5817 8 24C8 28.4183 4.41828 32 0 32C-4.41828 32 -8 28.4183 -8 24C-8 19.5817 -4.41828 16 0 16Z" transform="rotate(-90 0 16)" fill="currentColor"/><path d="M6.33975 7.33975C10.758 7.33975 14.3397 10.9215 14.3397 15.3397C14.3397 19.758 10.758 23.3397 6.33975 23.3397C1.92147 23.3397 -1.66025 19.758 -1.66025 15.3397C-1.66025 10.9215 1.92147 7.33975 6.33975 7.33975Z" transform="rotate(-60 6.33975 7.33975)" fill="currentColor"/></svg>
// );

// const partnerLogos = [
//   <Logo1 />, <Logo2 />, <Logo3 />, <Logo4 />,
//   <Logo5 />, <Logo6 />, <Logo7 />, <Logo8 />,
//   <Logo9 />, <Logo10 />, <Logo11 />, <Logo12 />,
// ];

// export default function TrustedPartners() {
//   return (
//     <section className="bg-[#f0f0f0] w-full py-16 sm:py-20">
//       <div className="container mx-auto max-w-7xl px-6 lg:px-8">
//         <div className="flex flex-col lg:flex-row gap-20 lg:gap-24 items-start">
          
//           <div className="w-full lg:w-1/3 lg:sticky lg:top-20">
//             <div className={styles.backgroundText}>
//               75+
//             </div>
            
//             <div className="relative z-10">
//               <h2 className="text-4xl sm:text-5xl font-bold text-black tracking-tighter">
//                 Trusted Worldwide Partners
//               </h2>
//               <p className="mt-6 text-gray-600 leading-relaxed">
//                 Glaebam ipsam nunc at hic reponat nam dicta lius te est iriure in aut stante inceptos scandalum geania fioniam incere risus quia est ipsum aperam.
//               </p>
//               <a href="#" className="mt-8 inline-flex items-center gap-2 font-semibold text-black group">
//                 READ MORE
//                 <span className="transition-transform duration-300 group-hover:translate-x-1">
//                     <ArrowIcon />
//                 </span>
//               </a>
//             </div>
//           </div>

//           <div className="w-full lg:w-2/3">
//             <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-16">
//               {partnerLogos.map((LogoComponent, index) => (
//                 <div key={index} className="flex justify-center items-center text-black h-10 sm:h-12">
//                   {React.cloneElement(LogoComponent, { className: 'h-full w-auto' })}
//                 </div>
//               ))}
//             </div>
//           </div>
          
//         </div>
//       </div>
//     </section>
//   );
// }











//lfs issues
//this file 
// components/TrustedPartners.js

import React from 'react';
import styles from './TrustedPartners.module.css';

// === ICONS (Defined in the same file as requested) ===

const ArrowIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M9.62012 3.95312L13.6668 7.99979L9.62012 12.0465" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M2.33325 8H13.5533" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

// All 12 logos defined as components
const Logo1 = ({ className }) => (
  <svg className={className} viewBox="0 0 48 27" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.384 0.999999C12.384 0.999999 7.104 1.28 5.376 6.12C3.648 10.96 5.664 27 5.664 27H11.568C11.568 27 12.816 12.6 15.36 10.2C17.904 7.8 21.6 8.52 21.6 8.52V2.16C21.6 2.16 16.512 0.839999 12.384 0.999999Z" fill="currentColor"/><path d="M26.4 8.52C26.4 8.52 29.568 7.32 32.544 9.84C35.52 12.36 34.56 27 34.56 27H40.272C40.272 27 42.624 10.92 39.36 6.12C36.096 1.32 30.72 1.08 30.72 1.08L30.144 8.64H26.4V8.52Z" fill="currentColor"/><path d="M48 26.28C47.28 26.28 46.8 25.8 46.8 25.08C46.8 24.36 47.28 23.88 48 23.88C48.72 23.88 49.2 24.36 49.2 25.08C49.2 25.8 48.72 26.28 48 26.28" fill="currentColor"/></svg>
);
const Logo2 = ({ className }) => (
  <svg className={className} viewBox="0 0 42 34" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M26.5132 18.0003C25.0002 21.8333 22.0252 28.5 24.5002 32.5C27.5002 37.5 35.0002 35.5 38.0002 31C41.0002 26.5 38.1672 18.8333 34.5002 16.5C30.8332 14.1667 25.0002 15.5 26.5132 18.0003Z" fill="currentColor"/><path d="M15.4868 15.9997C16.9998 12.1667 19.9748 5.5 17.4998 1.5C14.4998 -3.5 6.99976 -1.5 3.99976 3C0.999756 7.5 3.83276 15.1667 7.49976 17.5C11.1668 19.8333 16.9998 18.5 15.4868 15.9997Z" fill="currentColor"/><path d="M13.5 18.8C16 17.5 23 13.5 28 15.5C32.5 17.5 29 25 24.5 26.5C18.5 28.5 13 24 13.5 18.8Z" fill="currentColor"/></svg>
);
const Logo3 = ({ className }) => (
  <svg className={className} viewBox="0 0 45 28" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="4.5" cy="4.5" r="4.5" fill="currentColor"/><circle cx="22.5" cy="4.5" r="4.5" fill="currentColor"/><circle cx="40.5" cy="4.5" r="4.5" fill="currentColor"/><circle cx="4.5" cy="23.5" r="4.5" fill="currentColor"/><circle cx="22.5" cy="23.5" r="4.5" fill="currentColor"/><circle cx="40.5" cy="23.5" r="4.5" fill="currentColor"/><path d="M9 14C13.5 14 18 14 22.5 14C27 14 31.5 14 36 14" stroke="currentColor" strokeWidth="3"/></svg>
);
const Logo4 = ({ className }) => (
  <svg className={className} viewBox="0 0 47 42" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M23.1429 0L0 12.5V37.5L23.1429 42L47 28V3L23.1429 0Z" fill="currentColor"/><path d="M23.5 21L0 8V33L23.5 42V21Z" fill="#fff"/><path d="M23.5 21L47 7V32L23.5 42V21Z" fill="#C4C4C4"/><path d="M23.5 21L47 7L23.5 0L0 8L23.5 21Z" fill="#fff"/></svg>
);
const Logo5 = ({ className }) => (
  <svg className={className} viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" clipRule="evenodd" d="M18 9C18 4.02944 13.9706 0 9 0C4.02944 0 0 4.02944 0 9C0 13.9706 4.02944 18 9 18C13.9706 18 18 13.9706 18 9ZM9 14C11.7614 14 14 11.7614 14 9C14 6.23858 11.7614 4 9 4C6.23858 4 4 6.23858 4 9C4 11.7614 6.23858 14 9 14Z" fill="currentColor"/><path fillRule="evenodd" clipRule="evenodd" d="M46 9C46 4.02944 41.9706 0 37 0C32.0294 0 28 4.02944 28 9C28 13.9706 32.0294 18 37 18C41.9706 18 46 13.9706 46 9ZM37 14C39.7614 14 42 11.7614 42 9C42 6.23858 39.7614 4 37 4C34.2386 4 32 6.23858 32 9C32 11.7614 34.2386 14 37 14Z" fill="currentColor"/><path fillRule="evenodd" clipRule="evenodd" d="M18 37C18 32.0294 13.9706 28 9 28C4.02944 28 0 32.0294 0 37C0 41.9706 4.02944 46 9 46C13.9706 46 18 41.9706 18 37ZM9 42C11.7614 42 14 39.7614 14 37C14 34.2386 11.7614 32 9 32C6.23858 32 4 34.2386 4 37C4 39.7614 6.23858 42 9 42Z" fill="currentColor"/><path d="M28 37C28 41.9706 32.0294 46 37 46C41.9706 46 46 41.9706 46 37C46 32.0294 41.9706 28 37 28C32.0294 28 28 32.0294 28 37ZM37 32C34.2386 32 32 34.2386 32 37C32 39.7614 34.2386 42 37 42C39.7614 42 42 39.7614 42 37C42 34.2386 39.7614 32 37 32Z" fill="currentColor"/></svg>
);
const Logo6 = ({ className }) => (
  <svg className={className} viewBox="0 0 54 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 28V0H6V22C6 22 6 15.5 10.5 15.5C15 15.5 15 22 15 22V0H21V22C21 22 21 15.5 25.5 15.5C30 15.5 30 22 30 22V0H36V22C36 22 36 15.5 40.5 15.5C45 15.5 45 22 45 22V0H51V28H45C45 28 45 23.5 40.5 23.5C36 23.5 36 28 36 28H30C30 28 30 23.5 25.5 23.5C21 23.5 21 28 21 28H15C15 28 15 23.5 10.5 23.5C6 23.5 6 28 6 28H0Z" fill="currentColor"/></svg>
);
const Logo7 = ({ className }) => (
  <svg className={className} viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="6" cy="6" r="6" fill="currentColor"/><circle cx="22" cy="6" r="6" fill="currentColor"/><circle cx="38" cy="6" r="6" fill="currentColor"/><circle cx="6" cy="22" r="6" fill="currentColor"/><circle cx="22" cy="22" r="6" fill="currentColor"/><circle cx="6" cy="38" r="6" fill="currentColor"/></svg>
);
const Logo8 = ({ className }) => (
  <svg className={className} viewBox="0 0 49 43" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M24.5 0L48.3157 42.75H0.684308L24.5 0Z" fill="currentColor"/><path d="M24.5 11.25L18.25 22.5L24.5 33.75L30.75 22.5L24.5 11.25Z" fill="#C4C4C4"/><path d="M12.5 28.5L18.25 22.5L24.5 28.5L18.75 34.5L12.5 28.5Z" fill="#C4C4C4"/><path d="M36.5 28.5L30.75 22.5L24.5 28.5L30.25 34.5L36.5 28.5Z" fill="#C4C4C4"/></svg>
);
const Logo9 = ({ className }) => (
  <svg className={className} viewBox="0 0 51 44" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M25.5 0L31.5269 16.5H49.3347L34.4039 26.6875L40.4308 42.5L25.5 32.3125L10.5692 42.5L16.5961 26.6875L1.66533 16.5H19.4731L25.5 0Z" fill="currentColor"/></svg>
);
const Logo10 = ({ className }) => (
  <svg className={className} viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22 0L44 22L22 44L0 22L22 0Z" fill="currentColor"/><path d="M22 10.833L33.167 22L22 33.167L10.833 22L22 10.833Z" stroke="#F0F0F0" strokeWidth="3"/><circle cx="6" cy="6" r="3" fill="#F0F0F0"/><circle cx="38" cy="6" r="3" fill="#F0F0F0"/><circle cx="6" cy="38" r="3" fill="#F0F0F0"/><circle cx="38" cy="38" r="3" fill="#F0F0F0"/></svg>
);
const Logo11 = ({ className }) => (
  <svg className={className} viewBox="0 0 45 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 10C0 4.47715 4.47715 0 10 0H35C40.5228 0 45 4.47715 45 10V10H10C4.47715 10 0 14.4772 0 20V10Z" fill="currentColor"/><path d="M0 30C0 24.4772 4.47715 20 10 20H45V30C45 35.5228 40.5228 40 35 40H10C4.47715 40 0 35.5228 0 30Z" fill="currentColor"/></svg>
);
const Logo12 = ({ className }) => (
  <svg className={className} viewBox="0 0 49 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M24.5 0C28.9183 0 32.5 3.58172 32.5 8C32.5 12.4183 28.9183 16 24.5 16C20.0817 16 16.5 12.4183 16.5 8C16.5 3.58172 20.0817 0 24.5 0Z" transform="rotate(30 24.5 0)" fill="currentColor"/><path d="M37.7846 6.33975C42.2029 6.33975 45.7846 9.92147 45.7846 14.3397C45.7846 18.758 42.2029 22.3397 37.7846 22.3397C33.3663 22.3397 29.7846 18.758 29.7846 14.3397C29.7846 9.92147 33.3663 6.33975 37.7846 6.33975Z" transform="rotate(60 37.7846 6.33975)" fill="currentColor"/><path d="M48 24C48 28.4183 44.4183 32 40 32C35.5817 32 32 28.4183 32 24C32 19.5817 35.5817 16 40 16C44.4183 16 48 19.5817 48 24Z" transform="rotate(90 48 24)" fill="currentColor"/><path d="M41.6603 37.7846C46.0785 37.7846 49.6603 41.3663 49.6603 45.7846C49.6603 50.2029 46.0785 53.7846 41.6603 53.7846C37.242 53.7846 33.6603 50.2029 33.6603 45.7846C33.6603 41.3663 37.242 37.7846 41.6603 37.7846Z" transform="rotate(120 41.6603 37.7846)" fill="currentColor"/><path d="M24 32C28.4183 32 32 35.5817 32 40C32 44.4183 28.4183 48 24 48C19.5817 48 16 44.4183 16 40C16 35.5817 19.5817 32 24 32Z" transform="rotate(-150 24 32)" fill="currentColor"/><path d="M7.33975 29.7846C11.758 29.7846 15.3397 33.3663 15.3397 37.7846C15.3397 42.2029 11.758 45.7846 7.33975 45.7846C2.92147 45.7846 -0.660254 42.2029 -0.660254 37.7846C-0.660254 33.3663 2.92147 29.7846 7.33975 29.7846Z" transform="rotate(-120 7.33975 29.7846)" fill="currentColor"/><path d="M0 16C4.41828 16 8 19.5817 8 24C8 28.4183 4.41828 32 0 32C-4.41828 32 -8 28.4183 -8 24C-8 19.5817 -4.41828 16 0 16Z" transform="rotate(-90 0 16)" fill="currentColor"/><path d="M6.33975 7.33975C10.758 7.33975 14.3397 10.9215 14.3397 15.3397C14.3397 19.758 10.758 23.3397 6.33975 23.3397C1.92147 23.3397 -1.66025 19.758 -1.66025 15.3397C-1.66025 10.9215 1.92147 7.33975 6.33975 7.33975Z" transform="rotate(-60 6.33975 7.33975)" fill="currentColor"/></svg>
);


// Array main ab sirf component ke naam (reference) hain
const partnerLogos = [
  Logo1, Logo2, Logo3, Logo4, Logo5, Logo6, 
  Logo7, Logo8, Logo9, Logo10, Logo11, Logo12
];


export default function TrustedPartners() {
  return (
    <section className="bg-[#f0f0f0] w-full py-16 sm:py-20">
      <div className="container mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-20 lg:gap-24 items-start">
          
          <div className="w-full lg:w-1/3 lg:sticky lg:top-20">
            <div className={styles.backgroundText}>
              75+
            </div>
            
            <div className="relative z-10">
              <h2 className="text-4xl sm:text-5xl font-bold text-black tracking-tighter">
                Trusted Worldwide Partners
              </h2>
              <p className="mt-6 text-gray-600 leading-relaxed">
                Glaebam ipsam nunc at hic reponat nam dicta lius te est iriure in aut stante inceptos scandalum geania fioniam incere risus quia est ipsum aperam.
              </p>
              <a href="#" className="mt-8 inline-flex items-center gap-2 font-semibold text-black group">
                READ MORE
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                    <ArrowIcon />
                </span>
              </a>
            </div>
          </div>

          <div className="w-full lg:w-2/3">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-16">
              
              {/* Ab hum component ko yahan render kar rahe hain aur key prop de rahe hain */}
              {partnerLogos.map((LogoComponent, index) => (
                <div key={index} className="flex justify-center items-center text-black h-10 sm:h-12">
                  <LogoComponent className="h-full w-auto" />
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}