'use client';

import React, { useState, useEffect } from 'react';
import Button from './Button';

interface HeaderProps {
  onRequestDemo: () => void;
}

export default function Header({ onRequestDemo }: HeaderProps) {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling down 100px
      setShowButton(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <h1 className="font-[family-name:var(--font-lora)] text-3xl font-normal text-[#022B3A]">Dexter</h1>
          <Button
            variant="primary"
            size="sm"
            onClick={onRequestDemo}
            className={`transition-opacity duration-300 ${showButton ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          >
            Request a Demo
          </Button>
        </div>
      </div>
    </header>
  );
}
