// This is a test comment to trigger redeplo

import { Oswald } from 'next/font/google';
import './globals.css';

// Components
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import BackToTopButton from '@/components/BackToTopButton/BackToTopButton'; // <-- 1. YAHAN IMPORT KAREIN

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['400', '500', '700']
});

export const metadata = {
  title: 'Studio Fifty',
  description: 'A creative studio website built with Next.js',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={oswald.className}>
        <Navbar />
        <main>
          {children}
        </main>
        <Footer />
        
        <BackToTopButton /> {/* <-- 2. YAHAN COMPONENT KO ADD KAR DEIN */}
      </body>
    </html>
  );
}





