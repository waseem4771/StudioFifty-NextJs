// components/slider-data.js

// --- ICON COMPONENTS (SVG) ---

// Pehla icon waisa hi hai
const SparklesIcon = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 0L61.2 38.8L100 50L61.2 61.2L50 100L38.8 61.2L0 50L38.8 38.8L50 0Z" />
      <path d="M85 15L78.3 31.7L60 25L78.3 43.3L85 60L91.7 43.3L110 50L91.7 31.7L85 15Z" opacity="0.7" transform="scale(0.5) translate(10,10)" />
    </svg>
);
  
// --- NAYE ICONS YAHAN HAIN ---

// 'INNOVATION' ke liye naya icon
const BrainCircuitIcon = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
        <path d="M5 12h14" />
        <path d="M9 8h6" />
        <path d="M9 16h6" />
        <path d="M12 5v3" />
        <path d="M12 16v3" />
        <path d="M9 5a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2" />
        <path d="M9 19a2 2 0 0 0 2 2h2a2 2 0 0 0 2 -2" />
        <path d="M4 10a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2" />
        <path d="M4 14a2 2 0 0 0 -2 2v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2 -2v-2a2 2 0 0 0 -2 -2" />
    </svg>
);

// 'DESIGN' ke liye naya icon
const LayersIcon = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
        <path d="M8.588 4.586l3.412 -1.586l7 3.5v11l-7 3.5l-7 -3.5v-11z" />
        <path d="M16 17.5l-3.5 -1.75l-3.5 1.75" />
        <path d="M4 8l3.5 1.75l3.5 -1.75" />
        <path d="M4.641 11.859l3.359 -1.679l3.5 1.75" />
    </svg>
);

// 'SPEED' ke liye naya icon
const ZapIcon = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
        <path d="M13 3l-10 11h9l-1 7l10 -11h-9l1 -7z" />
    </svg>
);


// Navigation arrows (yeh waisay hi hain)
export const ArrowLeftIcon = () => (
    <svg width="1em" height="1em" viewBox="0 0 16 16" fill="currentColor"><path d="M7.854 1.146a.5.5 0 0 1 0 .708L2.707 7H14.5a.5.5 0 0 1 0 1H2.707l5.147 5.146a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/></svg>
);
  
export const ArrowRightIcon = () => (
    <svg width="1em" height="1em" viewBox="0 0 16 16" fill="currentColor"><path d="M8.146 1.146a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L13.293 8H1.5a.5.5 0 0 1 0-1h11.793L8.146 1.854a.5.5 0 0 1 0-.708z"/></svg>
);

// --- SLIDES KA DATA (NAYE ICONS KE SAATH UPDATE KAR DIYA HAI) ---
export const slidesData = [
    { id: 1, image: '/images/Testimonial/testamonial5.jpg', textLine1: 'SOLUTIONS YOU', textLine2: 'CAN TRUST', Icon: SparklesIcon },
    { id: 2, image: '/images/AboutMe/award1.jpg', textLine1: 'INNOVATION THAT', textLine2: 'INSPIRES', Icon: BrainCircuitIcon },
    { id: 3, image: '/images/AboutMe/aboutme1.jpg', textLine1: 'DESIGNED FOR', textLine2: 'THE FUTURE', Icon: LayersIcon },
    { id: 4, image: '/images/Feature/feature2.jpg', textLine1: 'BUILT FOR SPEED', textLine2: 'AND POWER', Icon: ZapIcon },
];