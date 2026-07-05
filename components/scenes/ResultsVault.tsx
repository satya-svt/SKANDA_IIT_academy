"use client";

import { ScrollReveal } from "@/components/react-bits/ScrollReveal";
import { CountUp } from "@/components/react-bits/CountUp";
import { ScrollFloat } from "@/components/react-bits/ScrollFloat";
import Image from "next/image";
import { Award, Trophy, Medal } from "lucide-react";

const topStudents = [
  { rank: "#1", name: "Koviri Gayathri", stream: "Sr. MPC", score: "989/1000", badge: Trophy },
  { rank: "#1", name: "Pedapudi Pavani", stream: "Sr. BiPC", score: "979/1000", badge: Trophy },
  { rank: "#1", name: "Gurrala Meenakshi", stream: "Jr. MPC", score: "464/470", badge: Award },
  { rank: "#1", name: "P. Sai Revathi", stream: "Jr. BiPC", score: "446/470", badge: Award },
  { rank: "#2", name: "Mallapelli Bhavani", stream: "Sr. MPC", score: "986/1000", badge: Medal },
  { rank: "#3", name: "Kakkala Sharimila", stream: "Sr. MPC", score: "981/1000", badge: Medal },
];

export default function ResultsVault() {
  return (
    <section id="results" className="relative py-24 bg-transparent overflow-hidden">
      
      {/* Light premium background glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold-warm opacity-5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-light opacity-5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-[10px] font-bold tracking-[0.2em] uppercase text-emerald-base mb-3">
              A.P. Inter Results 2026
            </h2>
            <h3 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 font-[family-name:var(--font-heading)] leading-tight">
              A Legacy of <span className="text-gold-gradient bg-clip-text text-transparent bg-gradient-to-r from-gold-metallic to-gold-warm">Excellence</span>
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Our students consistently achieve top state ranks, proving our commitment to disciplined, high-quality education.
            </p>
          </div>
        </ScrollReveal>

        {/* Counters */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-20">
          <ScrollReveal delay={0.2}>
            <div className="relative p-8 rounded-2xl bg-cream border border-gray-100 shadow-sm overflow-hidden group hover:-translate-y-1 transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-gold-warm/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10 flex flex-col items-center text-center">
                <h3 className="text-gray-500 font-semibold mb-4 text-sm uppercase tracking-widest">Senior Pass Rate</h3>
                <div className="text-5xl md:text-6xl font-bold text-gray-900 font-[family-name:var(--font-heading)] drop-shadow-sm">
                  <CountUp to={95.31} decimals={2} />%
                </div>
              </div>
            </div>
          </ScrollReveal>
          
          <ScrollReveal delay={0.4}>
            <div className="relative p-8 rounded-2xl bg-cream border border-gray-100 shadow-sm overflow-hidden group hover:-translate-y-1 transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-light/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10 flex flex-col items-center text-center">
                <h3 className="text-gray-500 font-semibold mb-4 text-sm uppercase tracking-widest">Junior Pass Rate</h3>
                <div className="text-5xl md:text-6xl font-bold text-gray-900 font-[family-name:var(--font-heading)] drop-shadow-sm">
                  <CountUp to={81.45} decimals={2} />%
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
        {/* Results Video Showcase */}
        <ScrollReveal delay={0.3}>
          <div className="relative w-full aspect-video rounded-[2rem] overflow-hidden shadow-2xl mb-20 max-w-5xl mx-auto border border-gray-100 group">
            <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center -z-10">
              <span className="text-gray-400 font-medium">Loading Video...</span>
            </div>
            <video
              src="/videos/results_compressed.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover transition-transform duration-[10000ms] ease-out group-hover:scale-105"
            />
          </div>
        </ScrollReveal>
        
        {/* Toppers Grid */}
        <ScrollReveal delay={0.2}>
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold text-gray-900 font-[family-name:var(--font-heading)] mb-2">Our Top Achievers</h3>
            <p className="text-gray-500 text-sm">55 Students with 850+ Marks (Sr. MPC)</p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {topStudents.map((student, i) => (
            <ScrollReveal delay={0.1 * i} key={i}>
              <div className="relative p-6 rounded-2xl bg-cream border border-gray-100 shadow-sm overflow-hidden group hover:border-gold-warm/30 hover:shadow-md transition-all duration-300">
                
                {/* Glow behind card content */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold-warm/5 rounded-full blur-2xl group-hover:bg-gold-warm/10 transition-all duration-300"></div>
                
                <div className="flex items-center gap-4 relative z-10 mb-6">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-100 overflow-hidden shrink-0">
                    {/* Placeholder for actual student photo */}
                    <div className="w-full h-full flex items-center justify-center bg-cream">
                      <student.badge className="w-8 h-8 text-gold-warm" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-gray-900 font-bold text-lg mb-0.5">{student.name}</h4>
                    <span className="text-emerald-base text-xs font-bold uppercase tracking-wider">{student.stream}</span>
                  </div>
                </div>
                
                <div className="flex items-end justify-between relative z-10 pt-4 border-t border-gray-100">
                  <div className="flex flex-col">
                    <span className="text-gray-400 text-[10px] uppercase tracking-widest mb-1">State Rank</span>
                    <span className="text-gold-warm font-[family-name:var(--font-heading)] font-bold text-2xl">{student.rank}</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-gray-400 text-[10px] uppercase tracking-widest mb-1">Score</span>
                    <span className="text-gray-900 font-bold text-xl">{student.score}</span>
                  </div>
                </div>

              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
