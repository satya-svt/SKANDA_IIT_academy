"use client";

import { ScrollReveal } from "@/components/react-bits/ScrollReveal";
import { ScrollFloat } from "@/components/react-bits/ScrollFloat";
import { CheckCircle2, Target, BookOpen, Users, Award, Shield, Lightbulb } from "lucide-react";

const aboutCards = [
  { icon: Target, title: "Mission-Driven", description: "Delivering quality intermediate education with focus on competitive exam success" },
  { icon: Shield, title: "Discipline & Values", description: "Building character alongside academics through structured learning environment" },
  { icon: Lightbulb, title: "Concept Clarity", description: "Strong foundation through deep understanding of fundamentals, not rote learning" },
  { icon: Users, title: "Student-Centered", description: "Personalized attention and mentoring for every student's unique learning journey" },
];

const programs = [
  {
    title: "Intermediate MPC",
    subtitle: "IIT-JEE Focus",
    description: "Mathematics, Physics, Chemistry with intensive JEE Main & Advanced preparation",
    features: ["JEE Main & Advanced", "Board Exam Excellence", "Olympiad Training"],
    popular: true,
  },
  {
    title: "Intermediate BiPC",
    subtitle: "NEET Focus",
    description: "Biology, Physics, Chemistry with dedicated NEET-UG exam preparation",
    features: ["NEET-UG Preparation", "AIIMS/JIPMER", "Board Toppers Program"],
    popular: true,
  },
  {
    title: "Board Excellence",
    subtitle: "State & CBSE",
    description: "Focused preparation for Board exams with guaranteed results",
    features: ["State Board", "CBSE Board", "ISC Board"],
    popular: false,
  },
  {
    title: "EAMCET Special",
    subtitle: "Engineering & Medical",
    description: "Specialized coaching for AP & TS EAMCET examinations",
    features: ["AP EAMCET", "TS EAMCET", "Rank Improvement"],
    popular: false,
  },
  {
    title: "Foundation Course",
    subtitle: "Class 10 to Inter",
    description: "Bridge course for smooth transition to competitive exam preparation",
    features: ["Concept Building", "Aptitude Development", "Early Preparation"],
    popular: false,
  },
];

export default function AboutUsScene() {
  return (
    <section className="relative py-10 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* About Us Header */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
          <div className="order-2 lg:order-1">
            <ScrollReveal delay={0.1}>
              <h2 className="text-[10px] font-bold tracking-widest uppercase text-emerald-base mb-3">
                About Us
              </h2>
              <h3 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 font-[family-name:var(--font-heading)] leading-tight">
                Shaping Future <span className="text-emerald-base">Leaders</span>
              </h3>
              <p className="text-lg text-gray-600 max-w-xl leading-relaxed">
                Sri Skanda IIT & Medical Academy is dedicated to transforming students into confident achievers through disciplined, concept-driven education. We provide the perfect environment for your academic journey.
              </p>
            </ScrollReveal>
          </div>
          <div className="order-1 lg:order-2">
            <ScrollReveal delay={0.3}>
              <div className="relative w-full aspect-square md:aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
                  <span className="text-gray-400 font-medium">Placeholder Image</span>
                </div>
                {/* <Image src="/placeholder-about.jpg" alt="About Us" fill className="object-cover" /> */}
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* About Us Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {aboutCards.map((card, i) => (
            <ScrollReveal delay={0.1 * i} key={i} className="h-full">
              <div className="bg-white p-6 rounded-2xl shadow-sm ring-1 ring-gray-100 hover:shadow-md hover:ring-emerald-200 transition-all h-full flex flex-col text-center">
                <div className="w-14 h-14 rounded-xl bg-emerald-50 text-emerald-base flex items-center justify-center mx-auto mb-5">
                  <card.icon className="w-7 h-7" />
                </div>
                <h4 className="font-bold text-gray-900 text-lg mb-3 font-[family-name:var(--font-heading)]">{card.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed flex-1">{card.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Banner Section */}
        <ScrollReveal delay={0.2}>
          <div className="mb-24 p-10 md:p-16 rounded-[2.5rem] bg-emerald-base text-center relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold-warm opacity-10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3"></div>
            
            <h3 className="text-2xl md:text-4xl font-bold text-white mb-6 font-[family-name:var(--font-heading)] relative z-10">
              "Future Doctors. Future Engineers. One Academy."
            </h3>
            <p className="text-emerald-50 max-w-3xl mx-auto text-lg leading-relaxed relative z-10">
              We nurture both medical and engineering aspirants under one roof, creating a competitive yet supportive ecosystem where students inspire each other to achieve greatness.
            </p>
          </div>
        </ScrollReveal>

        {/* Programs Section */}
        <ScrollReveal delay={0.1}>
          <div className="text-center mb-16">
            <h2 className="text-[10px] font-bold tracking-widest uppercase text-emerald-base mb-1.5">
              Programs
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 font-[family-name:var(--font-heading)]">
              Courses We Offer
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Comprehensive intermediate programs designed for academic excellence and competitive exam success.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((program, i) => (
            <ScrollReveal delay={0.1 * i} key={i} className="h-full">
              <div className={`bg-white p-8 rounded-2xl shadow-sm transition-all h-full flex flex-col relative ${program.popular ? 'ring-2 ring-emerald-base shadow-md' : 'ring-1 ring-gray-100 hover:shadow-md hover:ring-emerald-200'}`}>
                
                {program.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1 bg-gold-warm text-emerald-deep text-[10px] uppercase font-bold rounded-full shadow-sm tracking-widest whitespace-nowrap">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-base flex items-center justify-center shrink-0">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-xl font-[family-name:var(--font-heading)]">{program.title}</h4>
                    <span className="text-sm text-emerald-base font-semibold">{program.subtitle}</span>
                  </div>
                </div>
                
                <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">
                  {program.description}
                </p>
                
                <ul className="space-y-3 mt-auto">
                  {program.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-base shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700 font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
