"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import type { ServicedProperty } from "@/data/properties";

interface PropertyModalProps {
  property: ServicedProperty | null;
  onClose: () => void;
}

export default function PropertyModal({ property, onClose }: PropertyModalProps) {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  }, []);

  return (
    <AnimatePresence>
      {property && (
        <motion.div
          key={property.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  {property.address}
                </h3>
                <p className="text-sm text-gray-500">
                  {property.city}, {property.state} {property.zip}
                </p>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              <p className="text-xs text-gray-400 mb-2 italic text-center">
                drag slider to compare before and after
              </p>
              <div
                ref={containerRef}
                className="relative w-full h-64 md:h-80 rounded-xl overflow-hidden select-none cursor-ew-resize bg-gray-200"
                onMouseDown={() => (isDragging.current = true)}
                onMouseUp={() => (isDragging.current = false)}
                onMouseLeave={() => (isDragging.current = false)}
                onMouseMove={(e) => {
                  if (!isDragging.current) return;
                  updatePosition(e.clientX);
                }}
                onTouchMove={(e) => updatePosition(e.touches[0].clientX)}
                role="slider"
                aria-label="Before and after comparison"
                aria-valuenow={Math.round(sliderPos)}
                tabIndex={0}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${property.beforeImage})`,
                    clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                  }}
                />
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${property.afterImage})`,
                    clipPath: `inset(0 0 0 ${sliderPos}%)`,
                  }}
                />
                <div
                  className="absolute top-0 bottom-0 w-1 bg-white shadow-md"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7l-4 4 4 4M16 7l4 4-4 4" />
                    </svg>
                  </div>
                </div>
                <span className="absolute bottom-3 left-3 bg-black/50 text-white text-xs px-2 py-1 rounded">Before</span>
                <span className="absolute bottom-3 right-3 bg-black/50 text-white text-xs px-2 py-1 rounded">After</span>
              </div>

              <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
                <span>{property.description}</span>
                <span className="text-primary font-medium">{property.serviceDate}</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
