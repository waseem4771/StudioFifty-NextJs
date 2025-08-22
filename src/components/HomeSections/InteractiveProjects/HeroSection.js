

// "use client";

// import { useState } from 'react';
// import { menuItems } from '@/app/lib/data';

// // Arrow Icon (same as before)
// const ArrowIcon = () => (
//     <svg width="20" height="20" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-black">
//         <line x1="7" y1="17" x2="17" y2="7"></line>
//         <polyline points="7 7 17 7 17 17"></polyline>
//     </svg>
// );

// const HeroSection = () => {
//     const [activeIndex, setActiveIndex] = useState(0);

//     return (
//         // === YAHAN CHANGE HUA HAI (1) ===
//         // Section ki height ko 90vh se thoda aur kam karke 88vh kar diya hai
//         <div 
//             style={{ backgroundImage: `url(${menuItems[activeIndex].image})` }}
//             className="relative w-full h-[88vh] bg-cover bg-center text-white transition-all duration-700 ease-in-out rounded-2xl overflow-hidden"
//         >
//             <div className="absolute inset-0 bg-black/40"></div>

//             <div className="relative z-10 flex flex-col justify-end h-full p-8 md:p-12">
//                 <nav>
//                     <ul 
//                         onMouseLeave={() => setActiveIndex(0)} 
//                         // === YAHAN CHANGE HUA HAI (2) ===
//                         // Menu items ke beech ka gap 'md:gap-14' se 'md:gap-16' kar diya hai
//                         className="flex flex-col md:flex-row md:items-end gap-10 md:gap-16"
//                     >
//                         {menuItems.map((item, index) => (
//                             <li 
//                                 key={item.id} 
//                                 className="relative flex items-center gap-5 cursor-pointer"
//                                 onMouseEnter={() => setActiveIndex(index)}
//                             >
//                                 {/* Text box (no changes here) */}
//                                 {activeIndex === index && (
//                                     <div className="absolute bottom-full left-0 mb-6 w-72 transform -translate-y-4 opacity-100 transition-all duration-300">
//                                         <div className="bg-black/80 rounded-2xl p-6">
//                                             <p className="text-lg leading-relaxed">
//                                                 {item.description}
//                                             </p>
//                                         </div>
//                                     </div>
//                                 )}
                                
//                                 {/* Circle wala part (no changes here) */}
//                                 <div
//                                     className={`
//                                         w-14 h-14 rounded-full flex items-center justify-center transition-colors duration-300
//                                         ${activeIndex === index ? 'bg-white' : 'border border-white/40'}
//                                     `}
//                                 >
//                                     {activeIndex === index ? (
//                                         <ArrowIcon />
//                                     ) : (
//                                         <span className="text-xl font-semibold text-white/80">{item.id}</span>
//                                     )}
//                                 </div>
                                
//                                 {/* Text wala part (no changes here) */}
//                                 <div>
//                                     <h3 className="text-3xl font-bold">{item.title}</h3>
//                                     <p className="text-base text-white/70 font-semibold mt-1">{item.subtitle}</p>
//                                 </div>
//                             </li>
//                         ))}
//                     </ul>
//                 </nav>
//             </div>
//         </div>
//     );
// };

// export default HeroSection;
















// "use client";

// import { useState } from 'react';
// import { menuItems } from '@/app/lib/data';
// // Step 1: CSS Module ko import kiya
// import styles from './HeroSection.module.css';

// // Arrow Icon (same as before)
// const ArrowIcon = () => (
//     <svg width="20" height="20" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-black">
//         <line x1="7" y1="17" x2="17" y2="7"></line>
//         <polyline points="7 7 17 7 17 17"></polyline>
//     </svg>
// );

// const HeroSection = () => {
//     const [activeIndex, setActiveIndex] = useState(0);

//     return (
//         // Main container se 'style' aur kuch classes hata di hain. Ye ab sirf ek holder hai.
//         <div className="relative w-full h-[88vh] text-white rounded-2xl overflow-hidden">
            
//             {/* === YAHAN BADA CHANGE HUA HAI === */}
//             {/* Ab hum saari images ko yahan render kar rahe hain */}
//             <div className="absolute inset-0">
//                 {menuItems.map((item, index) => (
//                     <div
//                         key={item.id}
//                         style={{ backgroundImage: `url(${item.image})` }}
//                         // Class dynamically change hogi. Jo active hai uspar 'active' class lagegi.
//                         className={`${styles.backgroundImage} ${activeIndex === index ? styles.active : ''}`}
//                     />
//                 ))}
//             </div>

//             {/* Dark overlay ab images ke upar hai */}
//             <div className="absolute inset-0 bg-black/40"></div>

//             {/* Baaki saara content waisa ka waisa hai, wo ab in sab layers ke upar aayega */}
//             <div className="relative z-10 flex flex-col justify-end h-full p-8 md:p-12">
//                 <nav>
//                     <ul 
//                         onMouseLeave={() => setActiveIndex(0)} 
//                         className="flex flex-col md:flex-row md:items-end gap-10 md:gap-16"
//                     >
//                         {menuItems.map((item, index) => (
//                             <li 
//                                 key={item.id} 
//                                 className="relative flex items-center gap-5 cursor-pointer"
//                                 onMouseEnter={() => setActiveIndex(index)}
//                             >
//                                 {/* Text box (no change) */}
//                                 {activeIndex === index && (
//                                     <div className="absolute bottom-full left-0 mb-6 w-72 transform -translate-y-4 opacity-100 transition-all duration-300">
//                                         <div className="bg-black/80 rounded-2xl p-6">
//                                             <p className="text-lg leading-relaxed">
//                                                 {item.description}
//                                             </p>
//                                         </div>
//                                     </div>
//                                 )}
                                
//                                 {/* Circle wala part (no change) */}
//                                 <div
//                                     className={`
//                                         w-14 h-14 rounded-full flex items-center justify-center transition-colors duration-300
//                                         ${activeIndex === index ? 'bg-white' : 'border border-white/40'}
//                                     `}
//                                 >
//                                     {activeIndex === index ? (
//                                         <ArrowIcon />
//                                     ) : (
//                                         <span className="text-xl font-semibold text-white/80">{item.id}</span>
//                                     )}
//                                 </div>
                                
//                                 {/* Text wala part (no change) */}
//                                 <div>
//                                     <h3 className="text-3xl font-bold">{item.title}</h3>
//                                     <p className="text-base text-white/70 font-semibold mt-1">{item.subtitle}</p>
//                                 </div>
//                             </li>
//                         ))}
//                     </ul>
//                 </nav>
//             </div>
//         </div>
//     );
// };

// export default HeroSection;










"use client";

import { useState } from 'react';
import { menuItems } from '@/app/lib/data';
import styles from './HeroSection.module.css';

// Arrow Icon (same as before)
const ArrowIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-black">
        <line x1="7" y1="17" x2="17" y2="7"></line>
        <polyline points="7 7 17 7 17 17"></polyline>
    </svg>
);

const HeroSection = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        // Main container, responsive height and corners
        <div className="relative w-full h-screen md:h-[88vh] text-white rounded-none md:rounded-2xl overflow-hidden">
            
            {/* Background layers (no changes here) */}
            <div className="absolute inset-0">
                {menuItems.map((item, index) => (
                    <div
                        key={item.id}
                        style={{ backgroundImage: `url(${item.image})` }}
                        className={`${styles.backgroundImage} ${activeIndex === index ? styles.active : ''}`}
                    />
                ))}
            </div>

            {/* Dark overlay (no changes here) */}
            <div className="absolute inset-0 bg-black/40"></div>

            {/* Content container, responsive padding */}
            <div className="relative z-10 flex flex-col justify-end h-full p-6 md:p-12">
                <nav>
                    <ul 
                        onMouseLeave={() => setActiveIndex(0)} 
                        className="flex flex-col items-start md:flex-row md:items-end gap-8 md:gap-16"
                    >
                        {menuItems.map((item, index) => (
                            <li 
                                key={item.id} 
                                className="relative flex items-center gap-4 md:gap-5 cursor-pointer"
                                // Desktop ke liye 'hover'
                                onMouseEnter={() => setActiveIndex(index)}
                                // === CHANGE 1: Mobile ke liye 'tap/click' add kiya ===
                                onClick={() => setActiveIndex(index)}
                            >
                                {/* Text box */}
                                {activeIndex === index && (
                                    // === CHANGE 2: Text box ko responsive banaya ===
                                    <div className="absolute bottom-full left-0 mb-6 w-[80vw] max-w-xs md:w-72 transform -translate-y-4 transition-all duration-300">
                                        <div className="bg-black/80 rounded-2xl p-6">
                                            <p className="text-base md:text-lg leading-relaxed">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                )}
                                
                                {/* Circle and Text (responsive sizes are already correct) */}
                                <div className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center transition-colors duration-300 ${activeIndex === index ? 'bg-white' : 'border border-white/40'}`}>
                                    {activeIndex === index ? <ArrowIcon /> : <span className="text-lg md:text-xl font-semibold text-white/80">{item.id}</span>}
                                </div>
                                
                                <div>
                                    <h3 className="text-2xl md:text-3xl font-bold">{item.title}</h3>
                                    <p className="text-base font-semibold text-white/70 mt-1">{item.subtitle}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </div>
    );
};

export default HeroSection;