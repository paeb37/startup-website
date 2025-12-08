import React from 'react';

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
              Redact your deck in minutes—keep the story, drop the secrets
            </h1>

            {/* Subheadline */}
            <p
              className="font-[family-name:var(--font-source-serif-pro)] text-base sm:text-lg text-[#64748b] mb-6 leading-relaxed max-w-[700px]"
            >
              Upload a PowerPoint and we return a clean version in a few minutes with client names and sensitive data removed—ready to share without risk.
            </p>

            {/* Video Demo Section temporarily hidden */}
            {/*
              <div className="w-full max-w-[900px]">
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
              </div>
            */}

          </div>
        </div>
    </section>
  );
}
