'use client';

import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Info } from 'lucide-react';

type Version = 'original' | 'redacted';

const versions: Record<Version, { label: string }> = {
  original: { label: 'Original' },
  redacted: { label: 'Redacted' },
};

const slideCount = 4;
const slides = Array.from({ length: slideCount }, (_, idx) => idx + 1).map((num) => ({
  original: `/deck-original-${num}.png`,
  redacted: `/deck-redacted-${num}.png`,
}));

export default function RedactionDemo() {
  const [view, setView] = useState<Version>('redacted');
  const [page, setPage] = useState(1);
  const [loaded, setLoaded] = useState<Record<string, boolean>>({});
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    (Object.keys(versions) as Version[]).forEach((version) => {
      slides.forEach((slide, index) => {
        const key = `${version}-${index + 1}`;
        const img = new Image();
        img.onload = () => {
          if (!cancelled) {
            setLoaded((prev) =>
              prev[key] ? prev : { ...prev, [key]: true }
            );
          }
        };
        img.src = slide[version];
      });
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    setError(null);
  }, [view, page]);

  const goPrev = () => setPage((p) => (p === 1 ? slideCount : p - 1));
  const goNext = () => setPage((p) => (p === slideCount ? 1 : p + 1));

  const currentSrc = slides[page - 1]?.[view];
  const handleError = () => setError('Unable to load this slide image.');
  const handleLoad = () =>
    setLoaded((prev) => ({ ...prev, [`${view}-${page}`]: true }));

  return (
    <div className="w-full max-w-[62rem] mt-3">
      <div className="rounded-3xl bg-[#f8fafc] border border-[#e5edf5] shadow-lg py-5">
        <div className="flex flex-wrap items-center justify-center gap-3 mb-3">
          {(Object.keys(versions) as Version[]).map((key) => (
            <button
              key={key}
              onClick={() => setView(key)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors border ${
                view === key
                  ? 'bg-[#022B3A] text-white border-[#022B3A]'
                  : 'bg-white/90 text-[#022B3A] border-[#c6d4e3] hover:border-[#022B3A]'
              }`}
            >
              {versions[key].label}
            </button>
          ))}
        </div>

        <div className="max-w-[62rem] mx-auto">
          {error && (
            <div className="text-center text-sm text-red-600 py-8">{error}</div>
          )}
          {!error && (
            <div className="w-full flex items-center py-1 sm:py-2 px-2 sm:px-3">
              <div className="w-14 sm:w-16 flex justify-center">
                <button
                  onClick={goPrev}
                  className="p-3.5 rounded-full border border-[#d7e2eb] bg-white/95 backdrop-blur text-[#022B3A] shadow hover:-translate-y-0.5 hover:shadow-md transition-transform duration-200"
                  aria-label="Previous slide"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
              <div className="flex-1 flex justify-center px-1 sm:px-2">
                <img
                  src={currentSrc}
                  alt={`${view} slide ${page}`}
                  width={4000}
                height={2250}
                className="shadow-md border border-gray-100 max-h-[360px] sm:max-h-[480px] md:max-h-[560px] w-auto max-w-full object-contain bg-white"
                onError={handleError}
                onLoad={handleLoad}
                loading="eager"
              />
            </div>
              <div className="w-14 sm:w-16 flex justify-center">
                <button
                  onClick={goNext}
                  className="p-3.5 rounded-full border border-[#d7e2eb] bg-white/95 backdrop-blur text-[#022B3A] shadow hover:-translate-y-0.5 hover:shadow-md transition-transform duration-200"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
          {!error && (
            <div className="flex items-center justify-center gap-2 text-xs sm:text-sm text-gray-600 mt-3">
              <Info className="w-4 h-4 text-[#022B3A]" aria-hidden="true" />
              <span>This sample deck shows how Dexter returns a redacted slide.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
