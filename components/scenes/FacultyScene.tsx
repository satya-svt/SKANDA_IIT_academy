"use client";

import { useState } from "react";
import Image from "next/image";
import { ScrollReveal } from "@/components/react-bits/ScrollReveal";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

interface FacultyMember {
  name: string;
  role: string;
  exp: string;
  subj: string;
  image: string;
  objectPosition?: string;
}

// Consolidated data for the carousels
const adminMembers: FacultyMember[] = [
  { name: "U. Venkata Ramayya", role: "Chairman & Principal", exp: "23 Years", subj: "Sanskrit", image: "/images/faculty/u-venkata-ramayya.jpg", objectPosition: "50% 20%" },
  { name: "Esarapu Swamy", role: "Secretary", exp: "10 Years", subj: "Corporate", image: "/images/faculty/esarapu-swamy.jpg" },
  { name: "N. Padda Raju", role: "Admin. Gen. Manager", exp: "18 Years", subj: "Corporate", image: "/images/faculty/n-padda-raju.jpg" },
  { name: "G. Lovaraju", role: "Administrative Officer", exp: "10 Years", subj: "Safety", image: "/images/faculty/g-lovaraju.jpg" },
  { name: "P. Govind Raju", role: "Vice Principal", exp: "12 Years", subj: "Commerce", image: "/images/faculty/p-govind-raju.jpg" },
  { name: "Lovaraju Rayi", role: "Vice Principal", exp: "18 Years", subj: "English", image: "/images/faculty/lovaraju-rayi.jpg" },
  { name: "Tathapudi Anusha", role: "Lecturer", exp: "15 Years", subj: "English", image: "/images/faculty/tathapudi-anusha.jpg" },
  { name: "Guduru Gowri Reddy", role: "Lecturer", exp: "14 Years", subj: "Sanskrit", image: "/images/faculty/guduru-gowri-reddy.jpg" },
];

const mathsMembers: FacultyMember[] = [
  { name: "N. Anil Kumar", role: "Lecturer", exp: "21 Years", subj: "Mathematics", image: "/images/faculty/n-anil-kumar.jpg" },
  { name: "A. Suryanarayana", role: "Lecturer", exp: "15 Years", subj: "Mathematics", image: "/images/faculty/a-suryanarayana.jpg" },
  { name: "K.V. Lakshmi Durga", role: "Lecturer", exp: "14 Years", subj: "Mathematics", image: "/images/faculty/kv-lakshmi-durga.jpg" },
  { name: "K. Vijay Kumar", role: "Lecturer", exp: "15 Years", subj: "Mathematics", image: "/images/faculty/k-vijay-kumar.jpg" },
  { name: "S. Kondababu", role: "Lecturer", exp: "9 Years", subj: "Mathematics", image: "/images/faculty/s-kondababu.jpg" },
];

const physicsMembers: FacultyMember[] = [
  { name: "Garaga Yedukondalu", role: "Lecturer", exp: "19 Years", subj: "Physics", image: "/images/faculty/garaga-yedukondalu.jpg" },
  { name: "N. Pavan Kumar", role: "Lecturer", exp: "9 Years", subj: "Physics", image: "/images/faculty/n-pavan-kumar.jpg" },
  { name: "Gantasala Devi", role: "Lecturer", exp: "11 Years", subj: "Physics", image: "/images/faculty/gantasala-devi.jpg" },
  { name: "Avugaddi Divya", role: "Lecturer", exp: "6 Years", subj: "Physics", image: "/images/faculty/avugaddi-divya.jpg" },
  { name: "Karri Pavani", role: "Lecturer", exp: "2 Years", subj: "Physics", image: "/images/faculty/karri-pavani.jpg" },
];

const chemistryMembers: FacultyMember[] = [
  { name: "J. Santha Kumar", role: "Lecturer", exp: "9 Years", subj: "Chemistry", image: "/images/faculty/j-santha-kumar.jpg" },
  { name: "Ch. Appalaraju", role: "Lecturer", exp: "14 Years", subj: "Chemistry", image: "/images/faculty/ch-appalaraju.jpg" },
  { name: "D. Swarna Gowri", role: "Lecturer", exp: "8 Years", subj: "Chemistry", image: "/images/faculty/d-swarna-gowri.jpg" },
  { name: "Dakavarapu Raju", role: "Lecturer", exp: "6 Years", subj: "Chemistry", image: "/images/faculty/dakavarapu-raju.jpg" },
  { name: "P. B. Dorababu", role: "Lecturer", exp: "5 Years", subj: "Chemistry", image: "/images/faculty/p-b-dorababu.jpg" },
];

const biologyMembers: FacultyMember[] = [
  { name: "K. Bala Subrahmanyam", role: "Lecturer", exp: "15 Years", subj: "Biology", image: "/images/faculty/k-bala-subrahmanyam.jpg" },
  { name: "Anaparthi Bhavani", role: "Lecturer", exp: "5 Years", subj: "Botany", image: "/images/faculty/anaparthi-bhavani.jpg" },
  { name: "S. Dhamayanthi", role: "Lecturer", exp: "3 Years", subj: "Zoology", image: "/images/faculty/s-dhamayanthi.jpg" },
];

// Extracted Carousel Component
function DepartmentCarousel({ title, subtitle, members }: { title: string; subtitle?: string; members: FacultyMember[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % members.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + members.length) % members.length);
  };

  // Helper to get surrounding indices
  const getVisibleCards = () => {
    const total = members.length;
    const prev = (currentIndex - 1 + total) % total;
    const next = (currentIndex + 1) % total;
    return [prev, currentIndex, next];
  };

  const [prevIdx, currentIdx, nextIdx] = getVisibleCards();

  return (
    <div className="mb-24 last:mb-0 pt-10 border-t border-biscuit-dark/50 first:border-0 first:pt-0">
      <ScrollReveal>
        <div className="text-center mb-16">
          {subtitle && (
            <h2 className="text-[10px] font-bold tracking-[0.2em] uppercase text-emerald-base mb-3">
              {subtitle}
            </h2>
          )}
          <h3 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 font-[family-name:var(--font-heading)] leading-tight">
            {title}
          </h3>
        </div>
      </ScrollReveal>

      {/* Carousel Container */}
      <div className="relative max-w-5xl mx-auto flex items-center justify-center min-h-[450px] md:min-h-[490px]">
        
        {/* Navigation Buttons */}
        <button 
          onClick={prevSlide}
          aria-label={`Previous ${title} member`}
          className="absolute left-0 z-20 p-3 rounded-full bg-cream border border-gray-100 shadow-md text-emerald-base hover:bg-emerald-50 hover:scale-110 transition-all duration-300"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        <button 
          onClick={nextSlide}
          aria-label={`Next ${title} member`}
          className="absolute right-0 z-20 p-3 rounded-full bg-cream border border-gray-100 shadow-md text-emerald-base hover:bg-emerald-50 hover:scale-110 transition-all duration-300"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Cards Track */}
        <div className="relative w-full h-[400px] md:h-[460px] flex items-center justify-center perspective-1000">
          {members.map((member, idx) => {
            let position = "hidden";
            if (idx === currentIndex) position = "center";
            else if (idx === prevIdx) position = "left";
            else if (idx === nextIdx) position = "right";

            const isHidden = position === "hidden";

            return (
              <motion.div
                key={member.name + idx}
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
                className={`absolute left-1/2 top-1/2 -translate-y-1/2 w-64 md:w-80 h-[360px] md:h-[420px] ${isHidden ? 'pointer-events-none' : 'cursor-pointer'}`}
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
  );
}

export default function FacultyScene() {
  return (
    <section id="faculty" className="relative py-24 bg-transparent overflow-hidden">
      
      {/* Split Background Effect */}
      <div className="absolute top-0 left-0 w-full h-[60%] bg-biscuit-dark/50 rounded-b-[4rem] z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <ScrollReveal>
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 font-[family-name:var(--font-heading)] leading-tight">
              Our Distinguished <span className="text-emerald-base">Faculty</span>
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Learn from experienced educators dedicated to nurturing excellence and guiding students towards their academic goals.
            </p>
          </div>
        </ScrollReveal>

        <DepartmentCarousel 
          title="Leadership & Administration" 
          subtitle="Hall of Leaders" 
          members={adminMembers} 
        />
        
        <DepartmentCarousel 
          title="Department of Mathematics" 
          subtitle="IIT-JEE Focus" 
          members={mathsMembers} 
        />
        
        <DepartmentCarousel 
          title="Department of Physics" 
          subtitle="IIT-JEE Focus" 
          members={physicsMembers} 
        />
        
        <DepartmentCarousel 
          title="Department of Chemistry" 
          subtitle="IIT-JEE Focus" 
          members={chemistryMembers} 
        />
        
        <DepartmentCarousel 
          title="Department of Biology" 
          subtitle="NEET Focus" 
          members={biologyMembers} 
        />

      </div>
    </section>
  );
}

function FacultyCard({ member, isActive = false }: { member: FacultyMember; isActive?: boolean }) {
  return (
    <div className={`w-full h-full rounded-2xl overflow-hidden bg-cream border-2 flex flex-col group transition-all duration-300 ${isActive ? 'border-gold-warm shadow-xl' : 'border-gray-100 shadow-sm'}`}>
      
      {/* Image Area */}
      <div className="h-[60%] w-full bg-emerald-50 relative overflow-hidden">
        <Image
          src={member.image}
          alt={member.name}
          fill
          sizes="(max-width: 768px) 256px, 320px"
          style={member.objectPosition ? { objectPosition: member.objectPosition } : undefined}
          className={`object-cover object-top z-0 transition-transform duration-500 ${isActive ? 'group-hover:scale-105' : ''}`}
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${isActive ? 'from-emerald-deep/40' : 'from-gray-900/35'} via-transparent to-transparent z-10 pointer-events-none`}></div>
        
        {/* Subject Badge */}
        <div className="absolute top-4 right-4 z-20 px-3 py-1 rounded-full bg-cream/90 backdrop-blur-sm text-[10px] font-bold tracking-wider uppercase text-emerald-base shadow-sm">
          {member.subj}
        </div>
      </div>

      {/* Details Area */}
      <div className="h-[40%] p-5 flex flex-col items-center justify-center text-center bg-cream relative z-20">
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
