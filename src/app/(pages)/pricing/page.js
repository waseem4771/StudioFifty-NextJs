// AboutUs component ko uske path se import karein
import AboutUs from '@/components/Pages/AboutUs/AboutUs';
import PricingPlans from '@/components/Pages/PricingPlans/PricingPlans';

// Yeh aapka "About Us" page hai
export default function PricingPage() {
  return (
    <>
      {/* 
        Yahan Navbar ya Footer daalne ki zaroorat nahi hai.
        Woh layout.js se apne aap aa jayenge.
        Aapko sirf page ka specific content yahan rakhna hai.
      */}
      <PricingPlans/>
    </>
  );
}