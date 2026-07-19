"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const faqs = [
  {
    q: "Are you taking customers now?",
    a: "Not yet. We're building our customer list before launch. Fill out the contact form and we'll reach out once we're ready to start.",
  },
  {
    q: "How do you know if my yard is a good fit?",
    a: "We first check satellite imagery of your property. If necessary, we'll ask for photos. This helps us determine if our equipment can handle your yard.",
  },
  {
    q: "Do you mow front and back yards?",
    a: "Yes, depending on the size of the yard. We'll check your property first to make sure we're a good fit.",
  },
  {
    q: "Can you remove weeds?",
    a: "Yes, if you send photos first so we can see whether they're manageable. We'll be honest about what we can and can't handle.",
  },
  {
    q: "How much do you charge?",
    a: "We haven't finalized our pricing yet. We'll share that info when we launch. We're committed to keeping it affordable.",
  },
  {
    q: "What areas do you serve?",
    a: "We're focused on Collierville and the surrounding neighborhoods in Tennessee.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 md:py-28 bg-accent">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="text-primary font-semibold tracking-wide text-sm mb-3">
              FAQ
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto text-lg">
              Got questions? We&apos;ve got answers.
            </p>
          </div>
        </ScrollReveal>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <ScrollReveal key={index} delay={index * 0.05}>
              <div
                className={`bg-white rounded-xl border border-gray-100 overflow-hidden transition-shadow ${
                  openIndex === index ? "shadow-md" : "shadow-sm"
                }`}
              >
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="w-full flex items-center justify-between p-5 md:p-6 text-left"
                  aria-expanded={openIndex === index}
                >
                  <span className="font-semibold text-gray-900 text-base md:text-lg pr-4">
                    {faq.q}
                  </span>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="shrink-0"
                  >
                    <ChevronDown className="w-5 h-5 text-primary" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 md:px-6 pb-5 md:pb-6 text-gray-600 leading-relaxed">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
