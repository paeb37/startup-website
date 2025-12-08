'use client';

import React from 'react';
import RedactionDemo from './RedactionDemo';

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
            <h1
              className="font-[family-name:var(--font-lora)] text-3xl sm:text-4xl lg:text-5xl font-normal text-[#022B3A] mb-4 leading-tight max-w-4xl mt-4 lg:mt-8"
            >
              Share knowledge, not client secrets
            </h1>

            {/* Subheadline */}
            <p
              className="font-[family-name:var(--font-source-serif-pro)] text-base sm:text-lg text-[#64748b] mb-6 leading-relaxed max-w-[700px]"
            >
              Upload a Powerpoint and Dexter returns a clean, sharable deck in just minutes
            </p>

            <div className="w-full max-w-6xl mt-10">
              <div className="flex justify-center">
                <RedactionDemo />
              </div>
            </div>

          </div>
        </div>
    </section>
  );
}
