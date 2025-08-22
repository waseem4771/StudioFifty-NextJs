// Final commit for Vercel

// Homepage ke saare sections yahan import karein
import HeroSection from '@/components/HomePage/HeroSection/HeroSection';
import CreativeStudio from '@/components/HomePage/CreativeStudio/CreativeStudio';
import FeatureList from '@/components/HomePage/feature-list/feature-list';
import TestimonialHero from '@/components/HomePage/TestimonialHero/TestimonialHero';
import SelectedDesign from '@/components/HomePage/SelectedDesign/SelectedDesign';
import ProjectCards from '@/components/HomePage/ProjectCards/ProjectCards';
import ServicesSection from '@/components/HomePage/ServicesSection/ServicesSection';
import AboutStudio from '@/components/HomePage/AboutStudio/AboutStudio';
import FeaturesSection from '@/components/HomePage/FeaturesSection/FeaturesSection';
import ProjectsGrid from '@/components/HomePage/ProjectsGrid/ProjectsGrid';

// Yeh aapka Homepage component hai
export default function HomePage() {
  return (
    <>
      {/* Ab saare homepage sections yahan render honge */}
      <HeroSection/>
      <CreativeStudio/>
      <FeatureList/>
      <TestimonialHero/>
      <SelectedDesign/>
      <ProjectCards/>
      <ServicesSection/>
      <AboutStudio/>
      <FeaturesSection/>
      <ProjectsGrid/>
    </>
  );
}