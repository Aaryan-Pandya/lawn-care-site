"use client";

import {
  ShieldCheck,
  Heart,
  Search,
  Users,
  Sparkles,
  Home,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Affordable",
    description: "Fair prices that make sense for your neighborhood.",
  },
  {
    icon: Heart,
    title: "Honest Pricing",
    description: "What we quote is what you pay. No hidden fees.",
  },
  {
    icon: Search,
    title: "Careful Work",
    description: "We take our time and do the job right.",
  },
  {
    icon: Users,
    title: "Friendly Local Service",
    description: "Real people from your community, not some big company.",
  },
  {
    icon: Sparkles,
    title: "Attention to Detail",
    description: "We notice the little things that make a yard look great.",
  },
  {
    icon: Home,
    title: "Small Neighborhood Business",
    description: "Just a couple of local guys building something honest.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-primary font-semibold tracking-wide text-sm mb-3">
              WHY CHOOSE US
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              We Keep It Simple
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              No corporate nonsense. Just honest work at a fair price.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <ScrollReveal key={reason.title} delay={index * 0.08}>
                <div className="group flex items-start gap-4 p-5 rounded-xl hover:bg-accent/50 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center shrink-0 group-hover:bg-primary/10 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">
                      {reason.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
