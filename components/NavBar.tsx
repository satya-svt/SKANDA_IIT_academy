"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export function NavBar({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    // initial check
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about-us" },
    { name: "Faculty", href: "/faculty" },
    { name: "Results", href: "/results" },
    { name: "Events", href: "/events" },
  ];

  // For pages other than home that don't have a dark hero yet, 
  // the transparent text might be hard to read. However, the redesign calls for a dark green 
  // background everywhere at the top or we ensure the navbar always has enough contrast.
  // We will force the dark glassmorphism on non-home pages if they don't have a dark hero, 
  // but to keep it simple and elegant, let's use the dark theme for the navbar text consistently 
  // over dark backgrounds, which means the text should be white/light cream.
  const isDarkTextNeeded = false; // We will use white text for the premium dark aesthetic

  return (
    <div 
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-500 ease-in-out ${
        scrolled 
          ? "bg-emerald-deep/85 backdrop-blur-md border-b border-white/10 shadow-lg py-2" 
          : "bg-transparent border-b border-transparent py-5"
      } ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-3 group">
               <div className="relative overflow-hidden rounded-full ring-2 ring-white/20 group-hover:ring-gold-warm transition-all duration-300">
                 <Image src="/images/logo.jpeg" alt="Skanda Logo" width={scrolled ? 40 : 56} height={scrolled ? 40 : 56} className="object-contain transition-all duration-300" />
               </div>
               <span className={`font-bold text-xs sm:text-sm md:text-base lg:text-lg font-[family-name:var(--font-heading)] tracking-tight transition-colors duration-300 leading-tight max-w-[160px] sm:max-w-xs md:max-w-none ${scrolled ? 'text-white' : 'text-white drop-shadow-md'}`}>
                 Sri Skanda IIT and Medical Academy
               </span>
            </Link>
          </div>
          
          <ul className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={`relative text-sm font-medium transition-all duration-300 py-2 group ${
                      isActive ? "text-gold-warm" : "text-gray-200 hover:text-white"
                    }`}
                  >
                    {item.name}
                    <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-gold-warm transform origin-left transition-transform duration-300 ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
                  </Link>
                </li>
              );
            })}
          </ul>
          
          <div className="hidden md:block">
            <Link 
              href="/enquiry"
              className="btn-premium text-sm"
            >
              Admissions
            </Link>
          </div>

          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="p-2 text-white hover:text-gold-warm transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-emerald-deep/95 backdrop-blur-lg border-b border-white/10 shadow-2xl transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-4 py-6 space-y-4">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className={`block px-4 py-3 rounded-xl text-base font-medium transition-all ${
                pathname === item.href 
                  ? "bg-white/10 text-gold-warm" 
                  : "text-gray-200 hover:bg-white/5 hover:text-white"
              }`}
            >
              {item.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-white/10">
            <Link 
              href="/enquiry"
              onClick={() => setIsMenuOpen(false)}
              className="block w-full text-center btn-premium text-base py-3"
            >
              Admissions
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
