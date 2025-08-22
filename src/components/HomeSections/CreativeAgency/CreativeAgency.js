

"use client";
import React from 'react';
import HeroSection from './HeroSection';
import TrustedPartners from '@/components/Pages/PricingPlans/TrustedPartners';
import WorkProcessSection from './WorkProcess';
import Benefits from './Benefits';
import AwardsSection from '@/components/Pages/AboutMe/AwardsSection';
import HeroPage from '@/components/Portfolio/PortfolioSingle/CustomLayout/HeroPage';
import ServicesSection from '@/components/HomePage/ServicesSection/ServicesSection';
import ServicesGrid from '@/components/Pages/Services/ServicesGrid';





export default function CreativeAgency() {
  return (
    <>
      <HeroSection/>
      <TrustedPartners/>
      <WorkProcessSection/>
      <Benefits/>
      <AwardsSection/>
      <HeroPage/>
      <ServicesSection/>
      <ServicesGrid/>
    </>
  );
}