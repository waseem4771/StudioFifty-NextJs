// src/components/BlogHero.js

import styles from './BlogHero.module.css'; // CSS file ko import karein

const BlogHero = () => {
  return (
    // Main container - Background color #f8f8f8 add kar diya gaya hai
    <div className="bg-[#f8f8f8] pt-12 lg:pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-end">
        
        {/* Left Side: Main Heading */}
        <div>
          <h1 className={`${styles.textStroke} text-7xl lg:text-8xl font-extrabold leading-none tracking-tighter`}>
            BLOG
          </h1>
          <div className="flex items-end -mt-6 lg:-mt-10">
            <h2 className="text-gray-300 text-7xl lg:text-8xl font-extrabold leading-none tracking-tighter">
              GRID
            </h2>
            <div className="ml-6 mb-2">
              <p className="text-xl lg:text-2xl font-bold text-black leading-tight">FEATURED</p>
              <p className="text-xl lg:text-2xl font-bold text-black leading-tight">ARTICLES</p>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default BlogHero;