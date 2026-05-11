"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="bg-zinc-950 font-['Space_Grotesk'] uppercase tracking-tighter font-bold flex justify-between items-center px-6 w-full h-20 z-50 fixed top-0 border-b brutalist-border-b"
    >
      <div className="text-2xl font-black text-white tracking-tighter hover:text-hazard-orange transition-colors">JC CAR CARE</div>
      <div className="hidden md:flex space-x-8">
        <Link href="#services" className="text-white hover:bg-hazard-orange hover:text-black transition-colors px-4 py-2">SERVICES</Link>
        <Link href="#about" className="text-white hover:bg-hazard-orange hover:text-black transition-colors px-4 py-2">ABOUT</Link>
        <Link href="#gallery" className="text-white hover:bg-hazard-orange hover:text-black transition-colors px-4 py-2">GALLERY</Link>
        <Link href="#reviews" className="text-white hover:bg-hazard-orange hover:text-black transition-colors px-4 py-2">REVIEWS</Link>
      </div>
      <button className="bg-white text-zinc-950 px-6 py-3 font-label-caps text-label-caps uppercase brutalist-border hover-hazard transition-all rounded-none">
        BOOK REPAIR
      </button>
    </motion.nav>
  );
}
