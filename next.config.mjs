// /** @type {import('next').NextConfig} */
// const nextConfig = {};

// export default nextConfig;




// next.config.mjs

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Yeh images object aapke error ko hal karega
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;