"use client";

import { motion } from "framer-motion";
import { HeroVideoSequence } from "./HeroVideoSequence";

export function HeroSlider() {
  return (
    <div className="relative w-full h-[70vh] md:h-[85vh] overflow-hidden bg-black">
      {/* Seamless crossfading video sequence background */}
      <HeroVideoSequence />

      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center px-4">
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-4xl md:text-6xl font-bold text-white tracking-tight"
        >
          Sri Skanda IIT and NEET Academy
        </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-4 text-lg md:text-xl text-gray-200 max-w-2xl"
        >
          Shaping the future with discipline, knowledge, and integrity.
        </motion.p>
      </div>
    </div>
  );
}

