import React, { Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Products from './components/Products';
import WhyChooseUs from './components/WhyChooseUs';
import OurStory from './components/OurStory';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import FloatingWhatsApp from './components/FloatingWhatsApp';

// Code split only non-essential or very heavy components
const HowToOrder = React.lazy(() => import('./components/HowToOrder'));
const GiftPacks = React.lazy(() => import('./components/GiftPacks'));
const FAQ = React.lazy(() => import('./components/FAQ'));
const Footer = React.lazy(() => import('./components/Footer'));

// Simple loading skeleton
const SectionSkeleton = () => (
  <div className="w-full h-96 bg-[#FDF6EC] animate-pulse flex items-center justify-center">
    <div className="w-12 h-12 border-4 border-[#8B1A1A]/20 border-t-[#8B1A1A] rounded-full animate-spin"></div>
  </div>
);

function App() {
  return (
    <div className="relative min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Products />
        <WhyChooseUs />
        <OurStory />
        <Reviews />
        
        <Suspense fallback={<SectionSkeleton />}>
          <HowToOrder />
          <GiftPacks />
          <FAQ />
        </Suspense>
        
        <Contact />
      </main>
      
      <Suspense fallback={<div className="h-40 bg-[#FDF6EC]"></div>}>
        <Footer />
      </Suspense>
      
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
