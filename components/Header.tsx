'use client';

import React from 'react';
import Link from 'next/link';
import Button from './Button';

interface HeaderProps {
  onRequestDemo: () => void;
}

export default function Header({ onRequestDemo }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4 gap-6">
          <Link
            href="/"
            className="font-[family-name:var(--font-lora)] text-3xl font-normal text-[#022B3A] hover:text-[#033d52] transition-colors"
            aria-label="Go to homepage"
          >
            Dexter
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/security" className="text-sm font-medium text-[#022B3A] hover:text-[#033d52] transition-colors">
              Security
            </Link>
            <Button
              variant="primary"
              size="sm"
              onClick={onRequestDemo}
              className="whitespace-nowrap"
            >
              Get started
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
