import React from 'react';
import ServicesHero from './ServicesHero';
import ServicesGrid from './ServicesGrid';
import ServicesStudio from './ServicesStudio';
import TestimonialSlider from './TestimonialSlider';
import FeaturedContent from './FeaturedContent';
import LetsStartMarquee from './LetsStartMarquee';




export default function Services() {
  return (
    <>
      <ServicesHero/>
      <ServicesGrid/>
      <ServicesStudio/>
      <TestimonialSlider/>
      <FeaturedContent/>
      <LetsStartMarquee/>
    </>
  );
}