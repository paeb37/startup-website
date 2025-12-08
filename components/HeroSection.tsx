'use client';

import React from 'react';
import RedactionDemo from './RedactionDemo';

interface HeroSectionProps {
  onRequestDemo: () => void;
}

export default function HeroSection({ onRequestDemo }: HeroSectionProps) {
  return (
    <section className="relative bg-white pt-10 pb-14 sm:pt-12 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Centered Content Container */}
          <div className="flex flex-col items-center text-center">

            {/* Main Headline */}
            <h1
              className="font-[family-name:var(--font-lora)] text-4xl sm:text-5xl lg:text-6xl font-normal text-[#022B3A] mb-3 leading-[1.05] max-w-4xl mt-2 lg:mt-4"
            >
              Share knowledge, not client secrets
            </h1>

            {/* Subheadline */}
            <p
              className="font-[family-name:var(--font-source-serif-pro)] text-lg sm:text-xl text-gray-700 mb-4 leading-relaxed max-w-3xl"
            >
              Upload a Powerpoint and Dexter returns a clean, sharable deck in just minutes
            </p>

            <div className="w-full max-w-5xl mt-4 sm:mt-6">
              <div className="flex justify-center">
                <RedactionDemo />
              </div>
            </div>

          </div>
        </div>
    </section>
  );
}
