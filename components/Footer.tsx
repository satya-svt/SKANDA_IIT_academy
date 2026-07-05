"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";

const Facebook = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

const Instagram = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const WhatsApp = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
  </svg>
);


export function Footer() {
  return (
    <footer className="bg-emerald-deep pt-20 pb-10 border-t border-white/10 relative overflow-hidden">
      
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-base opacity-20 rounded-full blur-[80px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold-warm opacity-5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-6">
            <Link href="/" className="flex items-center gap-4 group inline-flex">
              <div className="relative overflow-hidden rounded-full ring-2 ring-white/20 group-hover:ring-gold-warm transition-all duration-300">
                <Image src="/images/logo.jpeg" alt="Skanda Logo" width={64} height={64} className="object-cover" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-white text-xl font-[family-name:var(--font-heading)] tracking-tight">Sri Skanda</span>
                <span className="text-gold-light text-xs font-semibold uppercase tracking-widest">Academy</span>
              </div>
            </Link>
            <p className="text-emerald-50/80 text-sm leading-relaxed max-w-sm">
              Tuni's premier academy for IIT-JEE and Medical entrance preparation. We are dedicated to transforming students into confident achievers through disciplined, concept-driven education.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href="https://www.facebook.com/share/192QRCBNpc/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-emerald-100 hover:bg-gold-warm hover:text-emerald-deep transition-all duration-300">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/sriskandaacademy?igsh=MXkwd2VhanJoNmtycg%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-emerald-100 hover:bg-gold-warm hover:text-emerald-deep transition-all duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="tel:9494407775" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-emerald-100 hover:bg-gold-warm hover:text-emerald-deep transition-all duration-300">
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-bold mb-6 font-[family-name:var(--font-heading)] text-lg">Quick Links</h4>
            <ul className="space-y-4">
              <li>
                <Link href="/about-us" className="text-emerald-50/70 hover:text-gold-light transition-colors text-sm inline-flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-gold-warm opacity-0 transition-opacity"></span>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#courses" className="text-emerald-50/70 hover:text-gold-light transition-colors text-sm inline-flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-gold-warm opacity-0 transition-opacity"></span>
                  Our Courses
                </Link>
              </li>
              <li>
                <Link href="/faculty" className="text-emerald-50/70 hover:text-gold-light transition-colors text-sm inline-flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-gold-warm opacity-0 transition-opacity"></span>
                  Faculty
                </Link>
              </li>
              <li>
                <Link href="/results" className="text-emerald-50/70 hover:text-gold-light transition-colors text-sm inline-flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-gold-warm opacity-0 transition-opacity"></span>
                  Results & Achievements
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-emerald-50/70 hover:text-gold-light transition-colors text-sm inline-flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-gold-warm opacity-0 transition-opacity"></span>
                  Events & Campus Life
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Admissions */}
          <div className="lg:col-span-4">
            <h4 className="text-white font-bold mb-6 font-[family-name:var(--font-heading)] text-lg">Admissions & Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-emerald-50/70 text-sm">
                <MapPin className="w-5 h-5 text-gold-warm shrink-0 mt-0.5" />
                <span>5-17-12, Red Convent Street,<br/>Tuni, Andhra Pradesh - 533401</span>
              </li>
              <li className="flex flex-col gap-3 text-emerald-50/70 text-sm">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-gold-warm shrink-0" />
                  <a href="tel:9494407775" className="hover:text-gold-light transition-colors">+91 94944 07775</a>
                </div>
                <div className="flex items-center gap-3">
                  <WhatsApp className="w-5 h-5 text-gold-warm shrink-0" />
                  <a href="https://wa.me/919494407776" target="_blank" rel="noopener noreferrer" className="hover:text-gold-light transition-colors">
                    +91 94944 07776 <span className="text-[10px] uppercase tracking-widest text-emerald-50/50 ml-1">(WhatsApp)</span>
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3 text-emerald-50/70 text-sm">
                <Mail className="w-5 h-5 text-gold-warm shrink-0" />
                <span>admissions@sriskandaacademy.com</span>
              </li>
            </ul>
            <div className="mt-8">
              <Link href="/enquiry" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-gold-warm/50 text-gold-light font-medium hover:bg-gold-warm hover:text-emerald-deep transition-all duration-300 text-sm">
                Apply for Admission
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-emerald-50/50 text-xs">
            © {new Date().getFullYear()} Sri Skanda IIT & Medical Academy. All rights reserved.
          </p>
          <p className="text-gold-warm/80 text-xs italic font-medium tracking-wide">
            "Where Discipline Meets Excellence"
          </p>
        </div>
      </div>
    </footer>
  );
}
