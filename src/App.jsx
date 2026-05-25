import React from 'react';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import Navbar from './components/common/Navbar';
import HeroSection from './components/sections/HeroSection';
import GoalsSection from './components/sections/GoalsSection';
import AudienceSection from './components/sections/AudienceSection';
import HighlightsSection from './components/sections/HighlightsSection';
import ContentSection from './components/sections/ContentSection';
import FormatSection from './components/sections/FormatSection';
import PriceAndValueSection from './components/sections/PriceAndValueSection';
import RegisterFormSection from './components/sections/RegisterFormSection';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-800 antialiased flex flex-col scroll-smooth">
      <Navbar />
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <GoalsSection />
        <AudienceSection />
        <HighlightsSection />
        <ContentSection />
        <FormatSection />
        <PriceAndValueSection />
        <RegisterFormSection />
      </main>
      <Footer />
    </div>
  );
}
