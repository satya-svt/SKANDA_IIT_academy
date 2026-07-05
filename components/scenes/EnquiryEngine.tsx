"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/react-bits/ScrollReveal";
import { Phone, Mail, MapPin, Clock, ArrowRight, CheckCircle2 } from "lucide-react";

const WhatsApp = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
  </svg>
);

export default function EnquiryEngine() {
  const [formState, setFormState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    studentName: "", parentName: "", phone: "", email: "", currentClass: "", course: "", message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");
    setTimeout(() => {
      setFormState("success");
      setFormData({ studentName: "", parentName: "", phone: "", email: "", currentClass: "", course: "", message: "" });
      setTimeout(() => setFormState("idle"), 5000);
    }, 1500);
  };

  return (
    <section id="enquiry" className="relative py-24" style={{ backgroundColor: '#F8F0E3' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Premium Banner */}
        <ScrollReveal>
          <div className="mb-16 w-full rounded-[2rem] bg-gradient-to-r from-emerald-base via-emerald-light to-emerald-base p-10 md:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold-warm/20 rounded-full blur-[80px]"></div>
            
            <div className="relative z-10 text-center md:text-left">
              <h3 className="text-3xl md:text-4xl font-[family-name:var(--font-heading)] font-bold text-white mb-2">
                Need Admission?
              </h3>
              <p className="text-emerald-50 text-lg">Call today to secure your future.</p>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-gold-light" />
                </div>
                <div className="text-left">
                  <span className="block text-emerald-100 text-xs uppercase tracking-widest">Call Us Now</span>
                  <span className="block text-white font-bold text-xl">+91 94944 07775</span>
                </div>
              </div>
              <button className="px-8 py-3 rounded-full bg-white text-emerald-base font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                Call Now
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Two-Column Layout */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-24">
          
          {/* Left Column: Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <ScrollReveal delay={0.1}>
              <h3 className="text-3xl font-[family-name:var(--font-heading)] font-bold text-gray-900 mb-8">
                Get in Touch
              </h3>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="group flex items-start gap-5 p-6 rounded-2xl bg-cream border border-gray-100 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-base flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-gray-900 font-bold mb-2">Phone</h4>
                  <div className="flex flex-col gap-1.5">
                    <p className="text-gray-600 text-sm">
                      <a href="tel:9494407775" className="hover:text-emerald-base transition-colors">+91 94944 07775</a>
                    </p>
                    <div className="flex items-center gap-1.5">
                      <WhatsApp className="w-3.5 h-3.5 text-emerald-base" />
                      <p className="text-gray-600 text-sm">
                        <a href="https://wa.me/919494407776" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-base transition-colors">+91 94944 07776</a>
                        <span className="text-[10px] uppercase tracking-widest text-gray-400 ml-1">(WhatsApp)</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div className="group flex items-start gap-5 p-6 rounded-2xl bg-cream border border-gray-100 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-base flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-gray-900 font-bold mb-1">Email</h4>
                  <p className="text-gray-600 text-sm mb-0.5">info@sriskandaacademy.com</p>
                  <p className="text-gray-600 text-sm">admissions@sriskandaacademy.com</p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <div className="group flex items-start gap-5 p-6 rounded-2xl bg-cream border border-gray-100 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-base flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-gray-900 font-bold mb-1">Address</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    5-17-12, Red Convent Street,<br/>
                    Tuni, Andhra Pradesh - 533401
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Modern Form */}
          <div className="lg:col-span-7">
            <ScrollReveal delay={0.3}>
              <div className="bg-cream p-8 md:p-10 rounded-[2rem] border border-gray-100 shadow-xl relative overflow-hidden">
                
                {formState === "success" && (
                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-cream/95 backdrop-blur-md">
                    <div className="w-20 h-20 rounded-full bg-emerald-50 text-emerald-base flex items-center justify-center mb-6 shadow-inner animate-bounce">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h3 className="text-gray-900 text-2xl font-[family-name:var(--font-heading)] font-bold mb-2">Enquiry Submitted</h3>
                    <p className="text-gray-500 text-center max-w-sm">Thank you for reaching out. Our admissions team will contact you shortly.</p>
                  </div>
                )}

                <h3 className="text-2xl font-[family-name:var(--font-heading)] font-bold text-gray-900 mb-8">Send us a Message</h3>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-900 text-sm font-semibold mb-2">Student Name *</label>
                      <input required type="text" placeholder="Enter student name" value={formData.studentName} onChange={(e) => setFormData({...formData, studentName: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:border-emerald-base focus:ring-2 focus:ring-emerald-base/20 outline-none transition-all text-sm placeholder:text-gray-400" />
                    </div>
                    <div>
                      <label className="block text-gray-900 text-sm font-semibold mb-2">Parent Name *</label>
                      <input required type="text" placeholder="Enter parent name" value={formData.parentName} onChange={(e) => setFormData({...formData, parentName: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:border-emerald-base focus:ring-2 focus:ring-emerald-base/20 outline-none transition-all text-sm placeholder:text-gray-400" />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-900 text-sm font-semibold mb-2">Phone Number *</label>
                      <input required type="tel" placeholder="+91 XXXXX XXXXX" pattern="[6-9][0-9]{9}" maxLength={10} value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:border-emerald-base focus:ring-2 focus:ring-emerald-base/20 outline-none transition-all text-sm placeholder:text-gray-400" />
                    </div>
                    <div>
                      <label className="block text-gray-900 text-sm font-semibold mb-2">Email Address</label>
                      <input type="email" placeholder="email@example.com" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:border-emerald-base focus:ring-2 focus:ring-emerald-base/20 outline-none transition-all text-sm placeholder:text-gray-400" />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-900 text-sm font-semibold mb-2">Current Class *</label>
                      <select required value={formData.currentClass} onChange={(e) => setFormData({...formData, currentClass: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:border-emerald-base focus:ring-2 focus:ring-emerald-base/20 outline-none transition-all text-sm">
                        <option value="">Select class</option>
                        <option value="10th">10th Class</option>
                        <option value="11th">11th (Jr. Inter)</option>
                        <option value="12th">12th (Sr. Inter)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-gray-900 text-sm font-semibold mb-2">Course Interested *</label>
                      <select required value={formData.course} onChange={(e) => setFormData({...formData, course: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:border-emerald-base focus:ring-2 focus:ring-emerald-base/20 outline-none transition-all text-sm">
                        <option value="">Select course</option>
                        <option value="MPC">M.P.C (JEE Focus)</option>
                        <option value="BiPC">Bi.P.C (NEET Focus)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-900 text-sm font-semibold mb-2">Message (Optional)</label>
                    <textarea placeholder="Any specific queries or requirements..." rows={4} value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:border-emerald-base focus:ring-2 focus:ring-emerald-base/20 outline-none transition-all text-sm placeholder:text-gray-400 resize-none"></textarea>
                  </div>

                  <button type="submit" disabled={formState === "submitting"} className="btn-premium w-full text-lg py-4 flex justify-center items-center gap-2 group">
                    {formState === "submitting" ? "Submitting..." : (
                      <>
                        Submit Enquiry 
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* Embedded Map */}
      <ScrollReveal>
        <div className="w-full h-96 relative border-y border-gray-200">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15264.444265432361!2d82.59755104273062!3d17.352409545089332!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a3a4146747b0a39%3A0x6b7fa1f17e2e50d5!2sTuni%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 w-full h-full grayscale-[30%] opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
          ></iframe>
        </div>
      </ScrollReveal>
    </section>
  );
}
