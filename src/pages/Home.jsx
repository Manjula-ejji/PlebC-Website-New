import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import OurWhy from '../components/OurWhy';
import Mission from '../components/Mission';
import OneDoctor from '../components/OneDoctor';
import AccessHealthcare from '../components/AccessHealthcare';
import Partners from '../components/Partners';
import ContactSection from '../components/ContactSection';

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash === '#contactus') {
      const el = document.getElementById('contactus');
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <div className="flex flex-col w-full">
      <Hero />
      <OurWhy />
      <Mission />
      <OneDoctor />
      <AccessHealthcare />
      <Partners />
      <ContactSection />
    </div>
  );
}
