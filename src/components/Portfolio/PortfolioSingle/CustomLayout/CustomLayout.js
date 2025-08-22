import React from 'react';
import HeroPage from './HeroPage';
import ProjectInfo from './ProjectInfo';
import Features from './Features';
import Testimonial from './Testimonial';
import ImageGrid from './ImageGrid';
import TestimonialSlider from '@/components/Pages/Services/TestimonialSlider';




export default function CustomLayout() {
  return (
    <>
  <HeroPage/>
  <ProjectInfo/>
  <Features/>
  <Testimonial/>
  <ImageGrid/>
  <TestimonialSlider/>
    </>
  );
}