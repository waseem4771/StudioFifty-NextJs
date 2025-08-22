// AboutUs component ko uske path se import karein
import AboutMe from '@/components/Pages/AboutMe/AboutMe';

// Yeh aapka "About Us" page hai
export default function AboutMePage() {
  return (
    <>
      {/* 
        Yahan Navbar ya Footer daalne ki zaroorat nahi hai.
        Woh layout.js se apne aap aa jayenge.
        Aapko sirf page ka specific content yahan rakhna hai.
      */}
      <AboutMe />
    </>
  );
}