"use client";

import { ScrollReveal } from "@/components/react-bits/ScrollReveal";
import { ScrollFloat } from "@/components/react-bits/ScrollFloat";
import { Quote, BookOpen, Users, Target, Shield, Award, LineChart } from "lucide-react";

const advantages = [
  { title: "Experienced IIT/Medical Faculty", desc: "Learn from teachers who have mentored 500+ successful selections.", icon: Users },
  { title: "Personal Mentoring System", desc: "One-on-one guidance for every student's academic journey.", icon: Shield },
  { title: "Result-Oriented Teaching", desc: "Proven methodology with consistent top ranks every year.", icon: Target },
  { title: "Competitive Environment", desc: "Study alongside motivated peers in a success-driven atmosphere.", icon: LineChart },
];

export default function VisionScene() {
  return (
    <>
      {/* Vision Section */}
      <section id="vision" className="relative py-24 bg-gradient-to-br from-emerald-deep via-emerald-950 to-[#05100B] overflow-hidden">
        {/* Subtle Decorative Pattern and Glowing Orbs */}
        <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '48px 48px' }}></div>
        
        {/* Floating Glowing Orbs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold-warm opacity-10 rounded-full blur-[150px] -translate-y-1/3 translate-x-1/3 pointer-events-none mix-blend-screen animate-pulse duration-[10000ms]"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-emerald-light opacity-15 rounded-full blur-[150px] translate-y-1/3 -translate-x-1/3 pointer-events-none mix-blend-screen"></div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <ScrollReveal delay={0.2}>
            <Quote className="w-16 h-16 md:w-20 md:h-20 text-gold-warm/20 mx-auto mb-8" />
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <h2 className="text-xl md:text-2xl lg:text-3xl font-[family-name:var(--font-heading)] font-semibold text-white leading-relaxed md:leading-loose mb-10 tracking-wide drop-shadow-sm">
              శ్రీ హర్ష - శ్రీ స్కాండ లో ప్రతి విద్యార్థి ఒక అమూల్య రత్నం అని మేము నమ్ముతున్నాం. సరైన మార్గదర్శకత్వం, ప్రోత్సాహం, మరియు ప్రేమతో నిండిన వాతావరణం ఉంటే, ప్రతి విద్యార్థి తన కలను విజయాలుగా మార్చుగలరు.
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.4}>
            <div className="inline-flex items-center gap-4">
              <div className="h-px w-12 bg-gold-warm/50"></div>
              <p className="text-gold-light text-sm md:text-base font-bold uppercase tracking-[0.2em]">
                Our Vision
              </p>
              <div className="h-px w-12 bg-gold-warm/50"></div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="relative py-24" style={{ backgroundColor: '#FAF9F6' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            
            {/* Left: Illustration / Visual Element */}
            <div className="order-2 lg:order-1">
              <ScrollReveal delay={0.2}>
                <div className="relative w-full aspect-square rounded-[2rem] overflow-hidden shadow-2xl bg-cream border border-gray-100 flex items-center justify-center">
                  {/* Generic Placeholder for Illustration */}
                  <div className="absolute inset-0 bg-emerald-50 animate-pulse flex flex-col items-center justify-center text-emerald-base/50">
                    <BookOpen className="w-16 h-16 mb-4" />
                    <span className="font-semibold tracking-widest uppercase text-sm">Illustration Placeholder</span>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right: Feature List */}
            <div className="order-1 lg:order-2">
              <ScrollReveal delay={0.1}>
                <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-emerald-base mb-4">
                  The Skanda Advantage
                </h2>
                <h3 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 font-[family-name:var(--font-heading)] leading-tight">
                  Why Choose <span className="text-emerald-base">Sri Skanda</span>
                </h3>
                <p className="text-lg text-gray-600 mb-12 leading-relaxed">
                  We combine traditional teaching values with modern methodologies to create an environment where every student can excel and achieve their dreams.
                </p>
              </ScrollReveal>

              <div className="space-y-6">
                {advantages.map((adv, i) => (
                  <ScrollReveal delay={0.2 + (i * 0.1)} key={i}>
                    <div className="flex items-start gap-5 p-5 rounded-2xl bg-cream border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 hover:border-emerald-200 transition-all duration-300 group">
                      <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-base flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-emerald-base group-hover:text-white transition-all duration-300">
                        <adv.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-lg mb-1">{adv.title}</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">{adv.desc}</p>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
