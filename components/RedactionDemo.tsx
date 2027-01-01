'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  { id: 4, title: 'Product comparison' },
  { id: 2, title: 'Market share' },
  { id: 3, title: 'Shelf audit' },
  { id: 1, title: 'Cover slide' },
];
const arrow = 'rounded-full border border-[#d7e2eb] bg-white text-navy shadow p-3 hover:border-navy';

export default function RedactionDemo() {
  const [view, setView] = useState('Redacted');
  const [index, setIndex] = useState(0);
  const slide = slides[index];

  return (
    <div className="max-w-[62rem] mx-auto rounded-3xl bg-[#f8fafc] border border-[#e5edf5] shadow-lg p-2 sm:p-5">
      <div className="flex justify-center gap-3 my-2 sm:mt-0 sm:mb-5">
        {['Original', 'Redacted'].map((label) => (
          <button
            key={label}
            aria-pressed={view === label}
            onClick={() => setView(label)}
            className="px-5 py-2 rounded-full text-sm font-semibold border border-[#c6d4e3] bg-white text-navy hover:border-navy aria-pressed:bg-navy aria-pressed:text-white aria-pressed:border-navy"
          >
            {label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-[auto_1fr_auto] items-center gap-2 sm:gap-5">
        <button
          className={arrow}
          aria-label="Previous slide"
          onClick={() => setIndex((index + slides.length - 1) % slides.length)}
        >
          <ChevronLeft size={18} />
        </button>
        <Image
          key={slide.id + view}
          src={`/deck-${view.toLowerCase()}-${slide.id}.png`}
          alt={`${slide.title}, ${view.toLowerCase()}`}
          width={4000}
          height={2250}
          sizes="(max-width: 640px) 96vw, (max-width: 992px) 80vw, 820px"
          priority
          className="col-span-3 row-start-1 sm:col-span-1 sm:col-start-2 w-full h-auto shadow-md"
        />
        <span className="sm:hidden text-sm text-gray-600">{index + 1} of {slides.length}</span>
        <button
          className={arrow}
          aria-label="Next slide"
          onClick={() => setIndex((index + 1) % slides.length)}
        >
          <ChevronRight size={18} />
        </button>
      </div>
      <p className="mt-3 mb-1 text-sm text-gray-600" aria-live="polite">
        <span className="hidden sm:inline">{index + 1} of {slides.length} · </span>
        {slide.title} · Early demo with sample data
      </p>
    </div>
  );
}
