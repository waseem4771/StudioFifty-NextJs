
// File: src/components/Contact/Contact.js

"use client";
import React from 'react';
import dynamic from 'next/dynamic';
import ContactSection from './ContactSection';
import ImageGridFooter from './ImageGridFooter';

// Hum MapComponent ko yahan dynamic import kar rahe hain.
// Is se server par load hone ka masla hal ho jayega.
const Map = dynamic(
  () => import('./MapComponent'), 
  { 
    ssr: false,
    loading: () => <p className="p-4">Map is loading...</p>
  }
);

export default function Contact() {
  return (
    <>
      {/* Aap yahan map ke ilawa aur bhi content daal sakte hain */}
      <Map />
      <ContactSection/>
      <ImageGridFooter/>
    </>
  );
}