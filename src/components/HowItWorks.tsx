"use client";

import { MessageSquare, Satellite, Camera, Phone } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const steps = [
  {
    icon: MessageSquare,
    title: "Text Us Your Address",
    description:
      "Shoot us a text with your property address and we'll add you to our interest list.",
    step: "01",
  },
  {
    icon: Satellite,
    title: "We Check Satellite Imagery",
    description:
      "We'll look at your property using satellite imagery to see if our equipment can handle your lawn.",
    step: "02",
  },
  {
    icon: Camera,
    title: "We Might Ask for Photos",
    description:
      "If needed, we'll ask for photos of your weeds to see if they're manageable for our setup.",
    step: "03",
  },
  {
    icon: Phone,
    title: "We'll Contact You at Launch",
    description:
      "We'll reach out when we officially begin taking customers. No spam, no pressure.",
    step: "04",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-accent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-primary font-semibold tracking-wide text-sm mb-3">
              HOW IT WORKS
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Getting Started Is Simple
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              No complicated process. Just a few easy steps to get on our list.
            </p>
          </div>
        </ScrollReveal>

        <div className="relative">
          <div className="hidden lg:block absolute left-[48%] top-8 bottom-8 w-px bg-primary/20" />

          <div className="space-y-12 md:space-y-16">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;
              return (
                <ScrollReveal
                  key={step.step}
                  delay={index * 0.15}
                  direction={isEven ? "left" : "right"}
                >
                  <div className="relative flex flex-col md:flex-row items-center gap-6 md:gap-0">
                    <div
                      className={`md:w-1/2 flex ${
                        isEven ? "md:justify-end md:pr-12" : "md:order-2 md:pl-12"
                      }`}
                    >
                      <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 max-w-md">
                        <div className="flex items-center gap-4 mb-3">
                          <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shrink-0">
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <span className="text-xs font-bold text-primary tracking-wider">
                              STEP {step.step}
                            </span>
                            <h3 className="text-lg font-bold text-gray-900">
                              {step.title}
                            </h3>
                          </div>
                        </div>
                        <p className="text-gray-600 leading-relaxed ml-16">
                          {step.description}
                        </p>
                      </div>
                    </div>

                    <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 z-10">
                      <div className="w-10 h-10 rounded-full bg-primary border-4 border-accent flex items-center justify-center">
                        <span className="text-xs font-bold text-white">
                          {step.step}
                        </span>
                      </div>
                    </div>

                    <div className="md:w-1/2" />
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
