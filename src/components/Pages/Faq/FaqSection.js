// components/FaqSection.js
'use client';

import { useState } from 'react';
import Image from 'next/image';
// CSS Module ko import kiya gaya hai
import styles from './FaqSection.module.css';

// === Data for the FAQ items ===
const faqItems = [
  { question: 'Do you offer custom website designs?', answer: 'Yes, we specialize in creating custom website designs tailored to your brand and needs. Our process involves discovery, design, development, and launch to ensure a perfect fit for your business.'},
  { question: 'What is your pricing structure like?', answer: 'Our pricing is project-based and depends on the scope and complexity of the work. We provide a detailed quote after an initial consultation to understand your requirements.'},
  { question: 'Can I see previous client work?', answer: 'Absolutely! You can view our portfolio on our website. We are proud of the work we have done and the results we have delivered for our clients.'},
  { question: 'How do you handle client feedback?', answer: 'Curabitur sed faucibus metus vitae iaculis neque lores tempor eu augue pulvinar imperdiet mauris enim pulvinar a tortor a vehicula gravida magna accumsan porttitor felis sed blandit vel metus magna. Integer hendrerit ornare eros augue congue.'},
  { question: 'How many revisions do you allow?', answer: 'We typically include two rounds of major revisions in our proposals. We believe in a collaborative process and work closely with you to get everything just right.'},
  { question: 'How do I contact customer support?', answer: 'You can contact our support team via email at info@example.com or by calling us at +1 123 456 7890 during business hours. We are always here to help.'}
];

// === Helper Components for Icons ===
const ArrowIcon = ({ className }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// === FAQ Item Component (Accordion Logic) ===
function FaqItem({ item, isOpen, onToggle }) {
  const { question, answer } = item;
  return (
    // CHANGE 1: Left section ko opar-neeche se aur barra kiya hai
    <div className="py-12 border-b border-gray-300">
      <button onClick={onToggle} className="w-full flex justify-between items-center text-left gap-4">
        <span className="text-lg md:text-xl font-bold text-gray-900">{question}</span>
        <span className={`flex-shrink-0 text-gray-600 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          <ArrowIcon />
        </span>
      </button>
      
      <div className={`${styles.answerWrapper} ${isOpen ? styles.answerWrapperOpen : ''}`}>
        <p className="text-gray-600 leading-relaxed pr-8">{answer}</p>
      </div>
    </div>
  );
}

// === Right Sidebar Component ===
function Sidebar() {
  return (
    // CHANGE 2: Right section ka gap kam kiya hai
    <aside className="space-y-6 lg:sticky lg:top-24">
      <div className={styles.sidebarCard}>
        <h3 className="text-xl font-bold text-gray-900">Need Help?</h3>
        {/* CHANGE 3: Right section ke andar ki spacing kam ki hai */}
        <p className="mt-3 text-gray-600">Aliquam lorem antelen, dapbus in, wiver quisfeugiat viverra nulla ut met varius</p>
        <div className="mt-5 space-y-2">
          <a href="mailto:info@example.com" className="block font-medium text-gray-800 hover:text-black">info@example.com</a>
          <a href="tel:+11234567890" className="block font-medium text-gray-800 hover:text-black">+1 123 456 7890</a>
        </div>
      </div>

      <div className={styles.discoverCard}>
        {/* Image height kam ki hai */}
        <div className="relative h-52 w-full">
          <Image src="/images/Testimonial/testamonial5.jpg" alt="Camera on a tripod" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 33vw"/>
        </div>
        {/* CHANGE 4: Right section ke andar ki padding kam ki hai */}
        <div className="p-6 bg-white">
          <h3 className="text-xl font-bold text-gray-900">Discover More</h3>
          <p className="mt-3 text-gray-600">Aliquam lorem antelen, dapbus in, wiver quisfeugiat Phasellus viverra nulla ut varius laoreet srtrum.</p>
          <div className="mt-5 relative flex items-center border-b-2 border-gray-300 focus-within:border-black transition-colors">
            <input type="text" placeholder="Search" className="w-full py-2 bg-transparent border-none focus:ring-0 placeholder:text-gray-500"/>
            <button aria-label="Search" className="text-gray-500"><SearchIcon /></button>
          </div>
        </div>
      </div>
    </aside>
  );
}

// === Main Section Component ===
export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(3);
  const handleToggle = (index) => setOpenIndex(openIndex === index ? null : index);

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-16 px-6 lg:px-0">
          <div className="lg:col-span-2">
            {faqItems.map((item, index) => (
              <FaqItem key={index} item={item} index={index} isOpen={openIndex === index} onToggle={() => handleToggle(index)} />
            ))}
          </div>
          <div className="lg:col-span-1 mt-12 lg:mt-0">
            <Sidebar />
          </div>
        </div>
      </div>
    </section>
  );
}