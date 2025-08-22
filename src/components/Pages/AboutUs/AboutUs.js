import React from 'react';
import DesignSection from './DesignSection';

import TestimonialHero from '@/components/HomePage/TestimonialHero/TestimonialHero';
import TeamSection from '@/components/HomePage/ProjectCards/TeamSection';
import TeamList from '@/components/HomePage/ProjectCards/TeamList';
import Newsletter from './Newsletter';
import ServicesSection from './ServicesSection';


export default function AboutUs() {
  return (
    <>
    <DesignSection />
    <TestimonialHero/>
    <TeamSection/>
    <TeamList/>
    <Newsletter/>
    <ServicesSection/>
    </>
  );
}