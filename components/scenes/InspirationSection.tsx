"use client";

import { ScrollReveal } from "@/components/react-bits/ScrollReveal";
import Image from "next/image";
import { Quote } from "lucide-react";

import { EventsMediaSlider, MediaItem } from "@/components/EventsMediaSlider";

const inspirationMedia: MediaItem[] = [
  { type: 'image', src: "/images/founder.png", durationMs: 5000 },
  { type: 'video', src: "/videos/jadarapu_compressed.mp4" }
];

export function InspirationSection() {
  return (
    <section className="py-24 bg-stone-50 relative overflow-hidden -mt-10">
      
      {/* Decorative background subtle pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, black 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left: Text Content */}
          <div className="order-2 lg:order-1">
            <ScrollReveal delay={0.2}>
              <h2 className="text-sm font-bold text-emerald-base uppercase tracking-[0.2em] mb-4">
                Inspiration of Sri Skanda
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-[family-name:var(--font-heading)] font-bold text-gray-900 mb-8 leading-tight">
                శ్రీమతి జడరపు <br />
                <span className="text-emerald-base">లక్ష్మీ సితారామమ్మ గారు</span>
              </h3>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <div className="relative">
                <Quote className="absolute -top-6 -left-6 w-12 h-12 text-emerald-50 opacity-80" />
                <p className="text-gray-600 leading-loose text-lg md:text-xl font-medium italic relative z-10">
                  &quot;Education is not just about academic excellence; it is about building character, instilling values, and preparing the next generation to face the world with courage and integrity. Our mission is to nurture every student&apos;s potential and guide them towards a bright and successful future.&quot;
                </p>
                <div className="mt-8 flex items-center gap-4">
                  <div className="h-px w-12 bg-gold-warm"></div>
                  <p className="text-gray-900 text-sm uppercase tracking-widest font-bold">
                    Founder&apos;s Message
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Image */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <ScrollReveal delay={0.5}>
              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-3xl overflow-hidden shadow-2xl ring-1 ring-black/5 transform hover:scale-[1.02] transition-transform duration-500 group">
                <EventsMediaSlider sequence={inspirationMedia} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
}
