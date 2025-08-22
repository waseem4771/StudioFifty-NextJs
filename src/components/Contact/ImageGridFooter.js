import React from 'react';

const ImageCard = ({ src, alt, className = '' }) => (
  // Humne aspect-ratio ka istemal kiya hai taake images hamesha square rahen
  <div className={`aspect-square w-full rounded-2xl sm:rounded-3xl overflow-hidden ${className}`}>
    <img src={src} alt={alt} className="w-full h-full object-cover" />
  </div>
);

const ImageGridFooter = () => {
  return (
    // YAHAN BACKGROUND COLOR KO bg-gray-100 SE bg-gray-300 KAR DIYA HAI
    <div className="bg-gray-300 p-4 sm:p-6 lg:p-8 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col gap-4 sm:gap-6">
        
        {/* Top Row */}
        <div className="flex flex-col md:flex-row gap-4 sm:gap-6">
          
          {/* Pehli do choti images */}
          <div className="w-full md:w-1/4">
            <ImageCard 
              src="/images/Service/service3.jpg" 
              alt="Vases with flowers"
            />
          </div>
          <div className="w-full md:w-1/4">
            <ImageCard 
              src="/images/Service/service4.jpg" 
              alt="Person wearing VR headset"
            />
          </div>
          
          {/* Bara Black Social Card */}
          <div className="w-full md:w-1/2 aspect-square md:aspect-auto bg-black text-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            {/* Social Links */}
            <div className="flex justify-end space-x-5 text-lg font-bold">
              <a href="#" className="hover:text-gray-400 transition-colors">fb.</a>
              <a href="#" className="hover:text-gray-400 transition-colors">in.</a>
              <a href="#" className="hover:text-gray-400 transition-colors">bh.</a>
            </div>
            {/* Main Text */}
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                Join on Our<br />Social Circle
              </h2>
              <p className="mt-4 text-gray-400 text-sm">© StudioFifty</p>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row gap-4 sm:gap-6">
          
          {/* Neeche ki do choti images */}
          <div className="w-full md:w-1/4">
            <ImageCard 
              src="/images/Service/service1.jpg" 
              alt="Abstract red vases"
            />
          </div>
          <div className="w-full md:w-1/4">
            <ImageCard 
              src="/images/Service/service2.jpg" 
              alt="Wooden robot toy"
            />
          </div>
          {/* Baaki 50% jagah khaali rahegi */}
          <div className="hidden md:block w-1/2"></div>
        </div>

      </div>
    </div>
  );
};

export default ImageGridFooter;