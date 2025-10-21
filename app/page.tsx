'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import DemoRequestModal from '@/components/DemoRequestModal';
import HowItWorksSection from '@/components/HowItWorksSection';
import BenefitsSection from '@/components/BenefitsSection';
import FAQSection from '@/components/FAQSection';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <Header onRequestDemo={() => setIsModalOpen(true)} />
      <main>
        <HeroSection onRequestDemo={() => setIsModalOpen(true)} />
        <HowItWorksSection />
        <BenefitsSection />
        <FAQSection />
      </main>
      <DemoRequestModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}