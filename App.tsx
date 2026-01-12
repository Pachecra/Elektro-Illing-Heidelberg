import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServiceSection from './components/ServiceSection';
import LocationSection from './components/LocationSection';
import InquiryWizard from './components/InquiryWizard';
import CareerSection from './components/CareerSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col w-full bg-slate-50">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <ServiceSection />
        <LocationSection />
        <InquiryWizard />
        <CareerSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;