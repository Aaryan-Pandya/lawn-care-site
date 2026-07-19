"use client";

import { motion } from "framer-motion";
import { Scissors, Sprout, TreePine } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const services = [
  {
    icon: Scissors,
    title: "Lawn Mowing",
    description:
      "Front and backyard mowing depending on yard size. We'll take a look at your property first to make sure our equipment is a good fit.",
    color: "from-emerald-500 to-green-600",
  },
  {
    icon: Sprout,
    title: "Weeding",
    description:
      "Send us several photos of weeds from different areas of your yard so we can determine if it's something we can handle. We'll let you know straight up.",
    color: "from-green-500 to-emerald-600",
  },
  {
    icon: TreePine,
    title: "Yard Cleanup",
    description:
      "Removal of sticks and light debris before mowing. We make sure your yard looks clean and cared for after every visit.",
    color: "from-emerald-600 to-green-700",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-primary font-semibold tracking-wide text-sm mb-3">
              WHAT WE OFFER
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Simple, straightforward lawn care services. No hidden extras,
              no surprises.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <ScrollReveal key={service.title} delay={index * 0.15}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm hover:shadow-lg transition-all duration-300 h-full flex flex-col"
                >
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 shadow-md`}
                  >
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed flex-1">
                    {service.description}
                  </p>
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
