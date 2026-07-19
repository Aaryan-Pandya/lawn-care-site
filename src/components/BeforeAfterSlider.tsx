"use client";

import { useState, useRef, useCallback } from "react";

const LOCAL_BEFORE = "/images/general/before.jpg";
const LOCAL_AFTER = "/images/general/after.jpg";
const STOCK_BEFORE =
  "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?q=80&w=2070&auto=format&fit=crop";
const STOCK_AFTER =
  "https://images.unsplash.com/photo-1597252294927-42c3a1eaddd8?q=80&w=2070&auto=format&fit=crop";

export default function BeforeAfterSlider() {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const [beforeSrc, setBeforeSrc] = useState(LOCAL_BEFORE);
  const [afterSrc, setAfterSrc] = useState(LOCAL_AFTER);
  const [usedFallback, setUsedFallback] = useState(false);

  const updatePosition = useCallback(
    (clientX: number) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
      setSliderPos((x / rect.width) * 100);
    },
    []
  );

  return (
    <div className="text-center">
      {usedFallback && (
        <p className="text-xs text-gray-400 mb-2 italic">
          placeholder image &mdash; add your own at
          /images/general/before.jpg and after.jpg
        </p>
      )}
      <div
        ref={containerRef}
        className="relative w-full max-w-2xl mx-auto h-64 md:h-80 rounded-2xl overflow-hidden select-none cursor-ew-resize bg-gray-200"
        onMouseDown={() => (isDragging.current = true)}
        onMouseUp={() => (isDragging.current = false)}
        onMouseLeave={() => (isDragging.current = false)}
        onMouseMove={(e) => {
          if (!isDragging.current) return;
          updatePosition(e.clientX);
        }}
        onTouchMove={(e) => updatePosition(e.touches[0].clientX)}
        role="slider"
        aria-label="Before and after lawn comparison"
        aria-valuenow={Math.round(sliderPos)}
        tabIndex={0}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${beforeSrc})`,
            clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={beforeSrc}
            alt=""
            className="hidden"
            onError={() => {
              setBeforeSrc(STOCK_BEFORE);
              setUsedFallback(true);
            }}
          />
        </div>
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${afterSrc})`,
            clipPath: `inset(0 0 0 ${sliderPos}%)`,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={afterSrc}
            alt=""
            className="hidden"
            onError={() => {
              setAfterSrc(STOCK_AFTER);
              setUsedFallback(true);
            }}
          />
        </div>
        <div
          className="absolute top-0 bottom-0 w-1 bg-white shadow-md"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center">
            <svg
              className="w-5 h-5 text-gray-700"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7l-4 4 4 4M16 7l4 4-4 4"
              />
            </svg>
          </div>
        </div>
        <span className="absolute bottom-3 left-3 bg-black/50 text-white text-xs px-2 py-1 rounded">
          Before
        </span>
        <span className="absolute bottom-3 right-3 bg-black/50 text-white text-xs px-2 py-1 rounded">
          After
        </span>
      </div>
    </div>
  );
}
