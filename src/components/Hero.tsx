"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const container = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0vh", "50vh"]);

  return (
    <main ref={container} className="h-screen flex flex-col pt-20 relative overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <img 
          alt="High-end car engine" 
          className="w-full h-full object-cover filter grayscale opacity-40 mix-blend-luminosity" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTR3LRSAt00lq64cOVY73ILIYRtfrkJXkRfukhEMJXCspmLNyJ1s-dzz3kXdOOUffP-kMPV-is47eCWs7s8HUKhkM3hGLODZcr_pU40Wz_bq9N84qn-8qEtk3weLJu-HkGb_cnYO0VcnCSUeQa_Qc1XqMQEol4sW_AY1kxdEgIamCjWbPKfjQE2LQO-WeUayZZ6p1uJULYaZ-99spVCMazDcSfPJRbxbRn-W3v1BEBPH36ECf-LcnoQMTMq18MIHNPaYg__5DNOA"
        />
      </motion.div>
      <div className="flex-grow flex flex-col justify-center px-container-padding z-10">
        <div className="max-w-7xl mx-auto w-full relative">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 0.8, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-headline-md text-headline-md text-primary absolute -top-8 md:-top-12 left-1/2 -translate-x-1/2 tracking-widest uppercase whitespace-nowrap"
          >
            J C Car Care Center
          </motion.h2>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-headline-xl text-headline-xl text-on-surface text-center mt-8 md:mt-12 uppercase"
          >
            MIAMI’S #1 RATED.
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mt-16 flex justify-center"
          >
            <button className="bg-hazard-orange text-surface-dim font-headline-md text-headline-md px-16 py-6 border border-white hover:bg-white hover:text-black transition-all brutalist-border uppercase">
              BOOK REPAIR
            </button>
          </motion.div>
        </div>
      </div>
      
      {/* Stat Bar */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="mt-auto z-10 bg-surface-container-low brutalist-border-t"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-outline">
          <div className="py-6 px-4 text-center hover:bg-surface-container-high transition-colors">
            <span className="font-label-caps text-label-caps text-on-surface block mb-2">RATING</span>
            <span className="font-headline-md text-headline-md text-primary">4.9</span>
          </div>
          <div className="py-6 px-4 text-center hover:bg-surface-container-high transition-colors">
            <span className="font-label-caps text-label-caps text-on-surface block mb-2">REVIEWS</span>
            <span className="font-headline-md text-headline-md text-primary">1,464</span>
          </div>
          <div className="py-6 px-4 text-center hover:bg-surface-container-high transition-colors">
            <span className="font-label-caps text-label-caps text-on-surface block mb-2">STATUS</span>
            <span className="font-headline-md text-headline-md text-primary">OPEN UNTIL 6PM</span>
          </div>
        </div>
      </motion.div>
    </main>
  );
}
