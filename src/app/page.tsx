"use client";

import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import HowItWorks from "@/components/HowItWorks";
import WhyChooseUs from "@/components/WhyChooseUs";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import ScrollReveal from "@/components/ScrollReveal";
import AnimatedCounter from "@/components/AnimatedCounter";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import InteractiveMap from "@/components/InteractiveMap";

export default function Home() {
  return (
    <>
      <Navigation />
      <HeroSection />
      <ServicesSection />

      <section className="py-16 md:py-20 bg-white border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <AnimatedCounter
                end={0}
                suffix="+"
                label="Customers Waiting"
                placeholder
              />
              <AnimatedCounter
                end={0}
                suffix=""
                label="Neighborhoods Served"
                placeholder
              />
              <AnimatedCounter
                end={0}
                suffix=""
                label="Jobs Completed"
                placeholder
              />
              <AnimatedCounter
                end={0}
                suffix=""
                label="Yards Mowed"
                placeholder
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      <InteractiveMap />

      <section className="py-20 md:py-28 bg-accent">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="text-primary font-semibold tracking-wide text-sm mb-3">
                SEE THE DIFFERENCE
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Before & After
              </h2>
              <p className="text-gray-600 max-w-xl mx-auto">
                Drag the slider to see the kind of results we aim for.
              </p>
            </div>
          </ScrollReveal>
          <BeforeAfterSlider />
        </div>
      </section>

      <HowItWorks />
      <WhyChooseUs />
      <FAQSection />
      <ContactSection />
      <Footer />
      <BackToTop />
    </>
  );
}
