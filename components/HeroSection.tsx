import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';

interface HeroSectionProps {
  onRequestDemo: () => void;
}

export default function HeroSection({ onRequestDemo }: HeroSectionProps) {
  return (
    <section className="relative bg-white py-8 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Centered Content Container */}
          <div className="flex flex-col items-center text-center">

            {/* Main Headline */}
            <motion.h1
              className="font-[family-name:var(--font-lora)] text-3xl sm:text-4xl lg:text-5xl font-normal text-[#022B3A] mb-4 leading-tight max-w-4xl mt-4 lg:mt-8"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              Share case experience without<br className="hidden sm:block" /> sharing client secrets
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              className="font-[family-name:var(--font-source-serif-pro)] text-base sm:text-lg text-[#64748b] mb-6 leading-relaxed max-w-[700px]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            >
              Every project your team completes becomes searchable institutional knowledge – automatically, securely.
            </motion.p>

            {/* Primary CTA Button */}
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            >
              <Button
                variant="primary"
                size="lg"
                onClick={onRequestDemo}
                className="px-8 py-4"
              >
                Request a Demo
              </Button>
            </motion.div>

            {/* Video Demo Section temporarily hidden */}
            {/*
              <motion.div
                className="w-full max-w-[900px]"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
              >
                <div className="relative rounded-lg overflow-hidden shadow-lg bg-[#f8fafc] p-4">
                  <div className="relative" style={{ paddingBottom: '50.2%' }}>
                    <video
                      controls
                      className="absolute inset-0 w-full h-full rounded"
                    >
                      <source src="/demo-video.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                </div>
              </motion.div>
            */}

          </div>
        </div>
    </section>
  );
}
