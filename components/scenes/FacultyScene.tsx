"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/react-bits/ScrollReveal";
import { ChevronLeft, ChevronRight, User } from "lucide-react";
import { motion } from "framer-motion";

// Consolidated list for the carousel
const facultyMembers = [
  { name: "U. Venkata Ramayya", role: "Chairman & Principal", exp: "23 Years", subj: "Sanskrit" },
  { name: "Esarapu Swamy", role: "Secretary", exp: "10 Years", subj: "Corporate" },
  { name: "N. Padda Raju", role: "Admin. Gen. Manager", exp: "18 Years", subj: "Corporate" },
  { name: "S. Kondababu", role: "Lecturer", exp: "9 Years", subj: "Mathematics" },
  { name: "K. Bala Subrahmanyam", role: "Lecturer", exp: "15 Years", subj: "Physics" },
  { name: "Gantasala Devi", role: "Lecturer", exp: "11 Years", subj: "Chemistry" },
];

export default function FacultyScene() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % facultyMembers.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + facultyMembers.length) % facultyMembers.length);
  };

  // Helper to get surrounding indices
  const getVisibleCards = () => {
    const total = facultyMembers.length;
    const prev = (currentIndex - 1 + total) % total;
    const next = (currentIndex + 1) % total;
    return [prev, currentIndex, next];
  };

  const [prevIdx, currentIdx, nextIdx] = getVisibleCards();

  return (
    <section id="faculty" className="relative py-24 bg-biscuit overflow-hidden">
      
      {/* Split Background Effect */}
      <div className="absolute top-0 left-0 w-full h-[60%] bg-biscuit-dark/50 rounded-b-[4rem] z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-[10px] font-bold tracking-[0.2em] uppercase text-emerald-base mb-3">
              Hall of Leaders
            </h2>
            <h3 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 font-[family-name:var(--font-heading)] leading-tight">
              Our Distinguished <span className="text-emerald-base">Faculty</span>
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Learn from experienced educators dedicated to nurturing excellence and guiding students towards their academic goals.
            </p>
          </div>
        </ScrollReveal>

        {/* Carousel Container */}
        <div className="relative max-w-5xl mx-auto flex items-center justify-center min-h-[450px]">
          
          {/* Navigation Buttons */}
          <button 
            onClick={prevSlide}
            className="absolute left-0 z-20 p-3 rounded-full bg-cream border border-gray-100 shadow-md text-emerald-base hover:bg-emerald-50 hover:scale-110 transition-all duration-300"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute right-0 z-20 p-3 rounded-full bg-cream border border-gray-100 shadow-md text-emerald-base hover:bg-emerald-50 hover:scale-110 transition-all duration-300"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Cards Track */}
          <div className="relative w-full h-[400px] flex items-center justify-center perspective-1000">
            {facultyMembers.map((member, idx) => {
              let position = "hidden";
              if (idx === currentIndex) position = "center";
              else if (idx === prevIdx) position = "left";
              else if (idx === nextIdx) position = "right";

              const isHidden = position === "hidden";

              return (
                <motion.div
                  key={member.name}
                  animate={{
                    opacity: isHidden ? 0 : position === "center" ? 1 : 0.4,
                    scale: isHidden ? 0.5 : position === "center" ? 1 : 0.75,
                    x: position === "center" ? "-50%" 
                       : position === "left" ? "-130%" 
                       : position === "right" ? "30%" 
                       : position === "hidden" && idx < currentIndex ? "-200%" 
                       : "100%",
                    zIndex: position === "center" ? 10 : isHidden ? -1 : 0,
                    filter: position === "center" ? "blur(0px)" : "blur(3px)",
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className={`absolute left-1/2 top-1/2 -translate-y-1/2 w-64 md:w-80 h-[320px] md:h-[380px] ${isHidden ? 'pointer-events-none' : 'cursor-pointer'}`}
                  onClick={() => {
                    if (position === "left") prevSlide();
                    if (position === "right") nextSlide();
                  }}
                >
                  <FacultyCard member={member} isActive={position === "center"} />
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}

function FacultyCard({ member, isActive = false }: { member: any, isActive?: boolean }) {
  return (
    <div className={`w-full h-full rounded-2xl overflow-hidden bg-cream border-2 flex flex-col group transition-all duration-300 ${isActive ? 'border-gold-warm shadow-xl' : 'border-gray-100 shadow-sm'}`}>
      
      {/* Image Area */}
      <div className="h-1/2 w-full bg-emerald-50 relative overflow-hidden flex items-center justify-center">
        {/* Placeholder for Photo */}
        <div className={`absolute inset-0 bg-gradient-to-t ${isActive ? 'from-emerald-base/90' : 'from-gray-900/60'} to-transparent opacity-60 z-10 group-hover:opacity-80 transition-opacity duration-300`}></div>
        <User className={`w-20 h-20 text-emerald-base/20 z-0 ${isActive ? 'group-hover:scale-110 transition-transform duration-500' : ''}`} />
        
        {/* Subject Badge */}
        <div className="absolute top-4 right-4 z-20 px-3 py-1 rounded-full bg-cream/90 backdrop-blur-sm text-[10px] font-bold tracking-wider uppercase text-emerald-base shadow-sm">
          {member.subj}
        </div>
      </div>

      {/* Details Area */}
      <div className="h-1/2 p-6 flex flex-col items-center justify-center text-center bg-cream relative z-20">
        <h4 className="text-xl font-bold text-gray-900 font-[family-name:var(--font-heading)] mb-1 group-hover:text-emerald-base transition-colors duration-300">
          {member.name}
        </h4>
        <p className="text-sm font-semibold text-gold-warm mb-3 uppercase tracking-widest">
          {member.role}
        </p>
        <p className="text-xs font-medium text-gray-500 bg-gray-50 px-3 py-1 rounded-full">
          {member.exp} Experience
        </p>
      </div>
      
    </div>
  );
}
