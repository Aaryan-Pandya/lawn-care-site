"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import properties, { type ServicedProperty } from "@/data/properties";
import PropertyModal from "./PropertyModal";
import ScrollReveal from "./ScrollReveal";

export default function InteractiveMap() {
  const [selectedProperty, setSelectedProperty] =
    useState<ServicedProperty | null>(null);

  return (
    <section id="our-work" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="text-primary font-semibold tracking-wide text-sm mb-3">
              OUR WORK
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Properties We&apos;ve Serviced
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Click a pin on the map or a property card to see before-and-after
              photos of our work.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-8">
          <ScrollReveal direction="left" className="lg:col-span-3">
            <div className="relative w-full h-80 md:h-96 rounded-2xl overflow-hidden shadow-md">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d209277.73911762608!2d-89.69653868889113!3d35.05043033277729!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x887f8a0b1c3c9f0f%3A0x8c6c1e0b5c9e0b0!2sCollierville%2C%20TN!5e0!3m2!1sen!2sus!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Collierville, TN service area"
                className="grayscale opacity-80"
              />

              {properties.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedProperty(p)}
                  className="absolute z-10 group cursor-pointer"
                  style={{
                    left: `${((p.lng + 89.75) / (89.65 - 89.75)) * 100}%`,
                    top: `${((35.07 - p.lat) / (35.07 - 35.02)) * 100}%`,
                  }}
                  aria-label={`View ${p.address}`}
                >
                  <div className="relative">
                    <MapPin className="w-8 h-8 text-primary drop-shadow-lg transition-transform group-hover:scale-125" />
                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white text-xs font-medium px-2 py-0.5 rounded shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      {p.address}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" className="lg:col-span-2" delay={0.15}>
            <div className="space-y-4">
              <h3 className="font-bold text-gray-900 text-lg">
                Serviced Properties
              </h3>
              {properties.length === 0 ? (
                <div className="bg-gray-50 rounded-xl p-6 text-center">
                  <MapPin className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                  <p className="text-sm text-gray-400">
                    No properties serviced yet. Check back after launch!
                  </p>
                </div>
              ) : (
                properties.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setSelectedProperty(p)}
                    className="w-full text-left bg-accent hover:bg-primary/10 rounded-xl p-4 transition-all group"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-primary inline-block mr-2 shrink-0" />
                    <div className="inline-flex flex-col">
                      <span className="font-semibold text-gray-900 text-sm group-hover:text-primary transition-colors">
                        {p.address}
                      </span>
                      <span className="text-xs text-gray-500">
                        {p.city}, {p.state} — Click to see before & after
                      </span>
                    </div>
                  </button>
                ))
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>

      <PropertyModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
      />
    </section>
  );
}
