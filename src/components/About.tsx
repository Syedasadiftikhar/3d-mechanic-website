"use client";
import { motion } from "framer-motion";

const technicians = [
  {
    name: "ANTHONY V.",
    title: "Master Diagnostic Technician",
    desc: "15+ years experience in European performance tuning and complex electronic diagnostics.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAwD8WxS8pEvlbrDQfqwpfmFZ_QL_gvzumanHp6JWgioZxMBLczE1WUel99jGQQ4goU-NwniDb9kMDe3wZYHf3htrjhDzXt18OHllC3pC6rleSYzQ1vtK7YXekJ-h717VjOR_gV_FeeDw03zQ6v8w5uUtBp1D7VIPdkHtAnYPx6Lkle_zwoD26kU4PdLzvEcbyDfa3zTA7ZBO6Te-rWoop9vcvR4YFAdPwwwBGChDYxnmfleose2mAp309L42gXJ7_xvA6wEp04zA"
  },
  {
    name: "MARCUS R.",
    title: "Suspension & Alignment Specialist",
    desc: "Precision track-day setups and structural geometry expert. Former lead tech for professional GT3 teams.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZenj3UXZYjj2BUvjJRgVrnSHYl7mwsyk0oh74XpzzVvEpKELA22GpfW9tlkGaOTZeZhJ6tZPtOGvoBfHEsb8gXIfI3x4k-k6GFgiFFd8-uP380xj_Xz_pj6-16w_LpnKdQrgUekkrM8MqueUNMedKCV4ovfRaRNlUeBYHZbQJGycpFIlsq00S-nh9cA0p8TQPADIT6T4Yg3_wLExdnRgBZi0s180H3zdDhfW10ZSTlIoMOGk3u1c9V6xqKHjWAJoe-uc92Z0OHA"
  },
  {
    name: "DAVID L.",
    title: "Engine Rebuild Specialist",
    desc: "Specializes in high-compression powerplants and forced induction systems. Obsessive attention to mechanical detail.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCSnlGr--pbYydu4KIe-WqtMraktVOFXZFffWiPb6ifzfsdG6O_gxvPzIU2ehzB7yLzDhM6g9ZmBktxszeZgOGUfbgQmJwOCmTiFx4xNJIDvjrt5b4d6Mvy9UYuXGLBIXJDHc3DMWCqLbPNAiZBFj1ZsHEEMUKi6JKT--aB9sdRpspil5-Eex0fpbqXfwdaHhQo5g75F-MuDP0NVkvpqCoPQ2cs-nWM3tyIQUC5Pf0IISri0s8cDqX0aINtl658rctKNUY03SVudg"
  },
  {
    name: "YOLONDA J.",
    title: "Detailing & Preservation Expert",
    desc: "Master of paint correction and ceramic protection. Treating every vehicle as a work of art.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCo-f0-bvJ--gZGV1PalWo3xWvtlQpUFMjCgQByJ3p3nbZT7sd4iTvwNbHO57KpLBzGTD2oKyIOIXxE5S2281nBHBWYNXZJxwW861HhQNqhHzC79hXeJF1WLzQpcESlNo021W4uNfajEswEkWwQykSJUqIONkvUMOanVlnv8vRCzVbeokrr-KLKeNlotmUIxsIFZrlENvhM4SfcN5vybK1tF1tmSk2qGqC5_3-KlNQgJ7Ar4_nUYDNGvnPjPYQ_mujD5fOw7kKEKg"
  }
];

export default function About() {
  return (
    <section id="about" className="flex-grow w-full max-w-[1440px] mx-auto px-container-padding py-margin-page flex flex-col gap-16 relative z-20">
      {/* Header Section */}
      <header className="flex flex-col gap-4 border-b border-surface-tint pb-8">
        <motion.h1 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="font-headline-xl text-headline-xl text-on-surface uppercase"
        >
          THE TECHNICIANS
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-body-lg text-body-lg text-primary max-w-2xl"
        >
          Precision engineering requires precision execution. Meet the specialists who treat every chassis, engine block, and alignment as a technical masterpiece.
        </motion.p>
      </header>
      
      {/* Technical Grid - Technicians */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter bg-outline p-gutter border border-outline">
        {technicians.map((tech, idx) => (
          <motion.article 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            key={tech.name} 
            className="bg-background flex flex-col relative group overflow-hidden"
          >
            <div className="h-[400px] w-full relative border-b border-outline overflow-hidden grayscale contrast-125 group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105">
              <img 
                src={tech.img} 
                alt={`${tech.name} portrait`} 
                className="w-full h-full object-cover" 
              />
            </div>
            <div className="p-8 flex flex-col gap-4 relative z-10 bg-background group-hover:bg-surface-container-low transition-colors duration-300 h-full">
              <div className="flex justify-between items-start">
                <h2 className="font-headline-md text-headline-md text-hazard-orange uppercase tracking-tight">{tech.name}</h2>
                <span className="bg-hazard-orange w-3 h-3 block mt-2"></span>
              </div>
              <div className="font-label-caps text-label-caps text-on-surface border-b border-outline pb-2 uppercase tracking-widest">
                {tech.title}
              </div>
              <p className="font-body-md text-body-md text-primary mt-2">
                {tech.desc}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
