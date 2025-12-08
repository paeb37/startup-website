'use client';

import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type Version = 'original' | 'redacted';

const versions: Record<Version, { label: string }> = {
  original: { label: 'Original' },
  redacted: { label: 'Redacted' },
};

const slideCount = 7;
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
    setError(null);
  }, [view, page]);

  const goPrev = () => setPage((p) => Math.max(1, p - 1));
  const goNext = () => setPage((p) => Math.min(slideCount, p + 1));

  const currentSrc = slides[page - 1]?.[view];
  const handleError = () => setError('Unable to load this slide image.');
  const handleLoad = () =>
    setLoaded((prev) => ({ ...prev, [`${view}-${page}`]: true }));

  return (
    <div className="w-full max-w-5xl mt-6">
      <div className="flex flex-wrap items-center justify-center gap-4 mb-3">
        {(Object.keys(versions) as Version[]).map((key) => (
          <button
            key={key}
            onClick={() => setView(key)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
              view === key
                ? 'bg-[#022B3A] text-white shadow-md'
                : 'bg-white text-[#022B3A] border border-[#022B3A]'
            }`}
          >
            {versions[key].label}
          </button>
        ))}

        <div className="flex items-center gap-2 ml-4">
          <button
            onClick={goPrev}
            disabled={page === 1}
            className="p-2 rounded-full border border-gray-300 text-gray-700 disabled:opacity-40"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-sm font-medium text-gray-700">
            Slide {page} / {slideCount}
          </span>
          <button
            onClick={goNext}
            disabled={page === slideCount}
            className="p-2 rounded-full border border-gray-300 text-gray-700 disabled:opacity-40"
            aria-label="Next slide"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="rounded-2xl bg-[#f7f9fb] overflow-hidden shadow-sm">
        <div className="max-w-full mx-auto px-4 py-4">
          {error && (
            <div className="text-center text-sm text-red-600 py-8">{error}</div>
          )}
          {!error && (
            <div className="flex justify-center">
              <div className="w-full flex justify-center">
                <img
                  src={currentSrc}
                  alt={`${view} slide ${page}`}
                  className="rounded-xl shadow-md max-h-[420px] object-contain"
                  onError={handleError}
                  onLoad={handleLoad}
                />
              </div>
            </div>
          )}
          {!error && !loaded[`${view}-${page}`] && (
            <div className="text-center text-sm text-gray-600 mt-2">Loading slide…</div>
          )}
        </div>
      </div>
    </div>
  );
}
