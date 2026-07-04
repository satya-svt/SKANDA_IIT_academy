"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/react-bits/ScrollReveal";
import { ScrollFloat } from "@/components/react-bits/ScrollFloat";
import { RotatingText } from "@/components/react-bits/RotatingText";
import { ChevronRight, GraduationCap, Users, Trophy, Award } from "lucide-react";

export default function HeroFacade() {
  const stats = [
    { icon: Users, value: "5000+", label: "Students" },
    { icon: Trophy, value: "20+", label: "JEE Qualified" },
    { icon: Award, value: "95%", label: "Pass Rate" },
    { icon: GraduationCap, value: "15+", label: "Years of Excellence" },
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0D261A] via-[#123524] to-[#0D261A] pt-24 pb-20 overflow-hidden">
      
      {/* Subtle Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-warm/5 rounded-full blur-[100px] mix-blend-screen animate-pulse duration-[8000ms]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-emerald-light/10 rounded-full blur-[120px] mix-blend-screen animate-pulse duration-[10000ms]"></div>
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] opacity-20"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Text Content */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left pt-10 lg:pt-0">
          <ScrollReveal delay={0.2}>
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8 shadow-sm">
              <div className="w-2 h-2 rounded-full bg-gold-warm animate-pulse" />
              <span className="text-xs uppercase tracking-[0.2em] text-gold-light font-semibold">
                The Fortress of Success
              </span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-[family-name:var(--font-heading)] font-bold text-white tracking-tight leading-[1.1] mb-6 drop-shadow-md">
              Building Strong Minds for <br/>
              <span className="text-gold-gradient bg-clip-text text-transparent bg-gradient-to-r from-gold-light to-gold-warm">
                Future Leaders
              </span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.4}>
            <p className="text-lg md:text-xl text-emerald-50/80 font-medium tracking-wide mb-8 max-w-xl leading-relaxed">
              Sri Skanda IIT & Medical Academy is dedicated to transforming students into confident achievers through disciplined, concept-driven education.
            </p>
          </ScrollReveal>
          
          <ScrollReveal delay={0.5}>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <Link href="/enquiry" className="btn-premium group flex items-center gap-2">
                Join Admissions
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/about-us" className="px-6 py-2.5 rounded-full border border-white/20 bg-white/5 text-white font-semibold hover:bg-white/10 hover:border-white/30 backdrop-blur transition-all duration-300 shadow-sm">
                Explore Academy
              </Link>
            </div>
          </ScrollReveal>
        </div>

        {/* Floating Statistics Grid */}
        <div className="relative mt-10 lg:mt-0">
          <div className="grid grid-cols-2 gap-4 md:gap-6 relative z-10">
            {stats.map((stat, i) => (
              <ScrollReveal delay={0.2 + (i * 0.1)} key={i}>
                <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 shadow-xl hover:bg-white/15 hover:-translate-y-1 transition-all duration-300 flex flex-col items-center lg:items-start group">
                  <div className="w-12 h-12 rounded-xl bg-gold-warm/20 text-gold-light flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-3xl font-bold text-white font-[family-name:var(--font-heading)] mb-1">
                    {stat.value}
                  </h4>
                  <p className="text-sm font-medium text-emerald-50/70 tracking-wide uppercase">
                    {stat.label}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          
          {/* Decorative glow behind stats */}
          <div className="absolute inset-0 bg-emerald-light/20 blur-[100px] rounded-full z-0 pointer-events-none"></div>
        </div>

      </div>

      {/* Overlapping Curved Divider */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20 pointer-events-none">
        <svg
          className="relative block w-full h-[50px] lg:h-[100px]"
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"
            className="fill-stone-50"
          ></path>
        </svg>
      </div>
    </section>
  );
}
