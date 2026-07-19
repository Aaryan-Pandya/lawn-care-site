"use client";

import { Phone, Mail, Globe } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import MapPlaceholder from "./MapPlaceholder";

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-primary font-semibold tracking-wide text-sm mb-3">
              GET IN TOUCH
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Join Our Interest List
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Drop us your info and we&apos;ll reach out when we launch.
              No spam, we promise.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <ScrollReveal direction="left">
            <form
              className="space-y-5"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    placeholder="Your full name"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    placeholder="(901) 555-1234"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="address"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Address
                </label>
                <input
                  type="text"
                  id="address"
                  required
                  placeholder="Your street address, Collierville, TN"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Tell us about your yard
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Roughly how big is your lawn? Any weeds or other details we should know?"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all hover:shadow-lg"
              >
                Get on the Interest List
              </button>

              <p className="text-xs text-gray-400 text-center">
                We&apos;ll only contact you about our lawn care service.
                No spam, ever.
              </p>
            </form>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.15}>
            <div className="space-y-8">
              <div>
                <h3 className="font-bold text-gray-900 text-lg mb-4">
                  Reach Out
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-gray-600">
                    <Phone className="w-5 h-5 text-primary shrink-0" />
                    <span>(901) 555-0123</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <Mail className="w-5 h-5 text-primary shrink-0" />
                    <span>naithanjohnson123@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <Globe className="w-5 h-5 text-primary shrink-0" />
                    <span>Facebook</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <Globe className="w-5 h-5 text-primary shrink-0" />
                    <span>Instagram</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 text-lg mb-4">
                  Service Area
                </h3>
                <MapPlaceholder />
              </div>

              <div className="bg-accent rounded-2xl p-6">
                <h3 className="font-bold text-gray-900 text-lg mb-2">
                  Not accepting jobs yet
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  We&apos;re still getting everything ready. Join our interest
                  list and we&apos;ll reach out the moment we start taking
                  customers.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
