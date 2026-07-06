"use client";

import { ScrollReveal } from "@/components/react-bits/ScrollReveal";
import Image from "next/image";
import { Calendar, ArrowRight } from "lucide-react";

import { EventsMediaSlider, MediaItem } from "@/components/EventsMediaSlider";

type EventItem = {
  title: string;
  desc: string;
  date: string;
  img: string;
  align: "left" | "right";
  mediaSequence?: MediaItem[];
};

const events: EventItem[] = [
  {
    title: "Sports",
    desc: "A grand celebration of physical fitness and sportsmanship where students showcase their athletic talents.",
    date: "December 15, 2026",
    img: "https://picsum.photos/id/1015/800/600?grayscale",
    align: "left",
    mediaSequence: [
      { type: 'image', src: "/images/sports_1_frame.jpg", durationMs: 6000 },
      { type: 'image', src: "/images/sports_2_frame.jpg", durationMs: 6000 },
      { type: 'image', src: "/images/sports_3.jpg", durationMs: 6000 },
      { type: 'image', src: "/images/sports_4.jpg", durationMs: 6000 },
    ]
  },
  {
    title: "Workshops & Training Activities",
    desc: "Encouraging young minds to present their innovative models and scientific projects to industry experts.",
    date: "January 20, 2027",
    img: "https://picsum.photos/id/1020/800/600?grayscale",
    align: "right",
    mediaSequence: [
      { type: 'image', src: "/images/workshop_1_frame.jpg", durationMs: 6000 },
      { type: 'image', src: "/images/workshop_2_frame.jpg", durationMs: 6000 },
      { type: 'image', src: "/images/workshop_3.jpg", durationMs: 6000 },
    ]
  },
  {
    title: "Culturals & Fests",
    desc: "A vibrant platform uncovering hidden talents in music, dance, public speaking, and fine arts.",
    date: "February 10, 2027",
    img: "https://picsum.photos/id/1011/800/600?grayscale",
    align: "left",
    mediaSequence: [
      { type: 'image', src: "/images/culture_1_frame.jpg", durationMs: 6000 },
      { type: 'image', src: "/images/culture_2_frame.jpg", durationMs: 6000 },
      { type: 'image', src: "/images/culture_3_frame.jpg", durationMs: 6000 },
      { type: 'image', src: "/images/culture_4_frame.jpg", durationMs: 6000 },
      { type: 'image', src: "/images/culture_5_frame.jpg", durationMs: 6000 },
      { type: 'image', src: "/images/culture_6_frame.jpg", durationMs: 6000 },
    ]
  },
];

export default function CampusLife() {
  return (
    <section id="events" className="relative py-24 bg-emerald-deep overflow-hidden">
      {/* Decorative Texture */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>
      <div className="absolute inset-0 opacity-20 bg-gradient-to-t from-emerald-900/50 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-20">
            <h2 className="text-[10px] font-bold tracking-[0.2em] uppercase text-emerald-base mb-3">
              Campus Life
            </h2>
            <h3 className="text-3xl md:text-5xl font-bold text-white mb-6 font-[family-name:var(--font-heading)] leading-tight">
              Events & <span className="text-emerald-base">Activities</span>
            </h3>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Education goes beyond the classroom. Explore the vibrant cultural, academic, and sporting events that shape our students.
            </p>
          </div>
        </ScrollReveal>
        
        {/* Horizontal Event Cards */}
        <div className="space-y-12 md:space-y-24">
          {events.map((evt, i) => (
            <ScrollReveal delay={0.2} key={i}>
              <div className={`flex flex-col ${evt.align === 'right' ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-16 items-center group`}>
                
                {/* Image Area */}
                <div className="w-full md:w-1/2 relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] md:aspect-[3/2]">
                  <div className="absolute inset-0 bg-gray-800 animate-pulse"></div>
                  
                  {evt.mediaSequence ? (
                    <div className="absolute inset-0 w-full h-full opacity-80 group-hover:opacity-100 transition-all duration-700 ease-in-out">
                      <EventsMediaSlider sequence={evt.mediaSequence} />
                    </div>
                  ) : (
                    <Image 
                      src={evt.img}
                      alt={evt.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out opacity-80 group-hover:opacity-100"
                    />
                  )}
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1A12] via-transparent to-transparent opacity-60"></div>
                </div>

                {/* Text Area */}
                <div className="w-full md:w-1/2 flex flex-col justify-center">
                  <div className="inline-flex items-center gap-2 text-emerald-base font-semibold text-sm mb-4">
                    <Calendar className="w-4 h-4" />
                    <span>{evt.date}</span>
                  </div>
                  
                  <h4 className="text-3xl md:text-4xl font-bold text-white mb-6 font-[family-name:var(--font-heading)] group-hover:text-gold-light transition-colors duration-300">
                    {evt.title}
                  </h4>
                  
                  <p className="text-gray-400 text-lg leading-relaxed mb-8">
                    {evt.desc}
                  </p>
                  
                </div>

              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
