

"use client";
import React from 'react';
import StudioHero from './StudioHero';
// <-- ServicesSection ka import path aapke project ke mutabiq adjust karein -->
import ServicesSection from '@/components/Pages/AboutUs/ServicesSection'; 
import Newsletter from '@/components/Pages/AboutUs/Newsletter';
import BlogGrid from './BlogGrid';
import HeroPage from '@/components/Portfolio/PortfolioSingle/CustomLayout/HeroPage';
import CompanyStats from './CompanyStats';
import AwardSection from './AwardSection';
import ImageGridFooter from '@/components/Contact/ImageGridFooter';

export default function DigitalAgency() {
  return (
    <>
      <StudioHero/>
      {/* <-- YAHAN TABDEELI KI GAYI HAI: showLogos={false} prop pass kiya gaya hai --> */}
      <ServicesSection showLogos={false} />
      <Newsletter/>
      <BlogGrid/>
      <HeroPage/>
      <CompanyStats/>
      <AwardSection/>
      <ImageGridFooter/>
    </>
  );
}