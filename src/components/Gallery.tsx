"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Gallery() {
  return (
    <section id="gallery" className="flex-grow flex flex-col items-center w-full max-w-[1440px] mx-auto px-container-padding py-section-gap gap-16 relative z-20">
      {/* Header Section */}
      <header className="w-full flex flex-col gap-4 border-b border-white pb-8">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="font-headline-xl text-headline-xl uppercase text-on-surface leading-none"
        >
          PRECISION <br/>
          <span className="text-hazard-orange">WORKS</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mt-4"
        >
          A curated documentation of mechanical excellence. High-contrast captures of engine bays, structural alignments, and immaculate detailing. Brutal honesty in every frame.
        </motion.p>
      </header>
      
      {/* Editorial Grid Layout */}
      <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-gutter bg-white border border-white">
        
        {/* Large Hero Image (Span 8) */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="md:col-span-8 bg-[#0B0B0B] relative group overflow-hidden h-[400px] md:h-[600px]"
        >
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnU6TQ1y6nhWl8T9yqeuQT6ClbvGAYD8U0NWBRZhOZugUVjKSVYf0D3rMizjzmabiXpt_jGDeUUp4oM28EX5mc5r9WANAGcGewin_cojs7AWhA96zBoDitOQ1tEL_4ZBnG6Q9zDgcC2WVhzc0DE3dUwNmPWiD8kvpgT_vUbNE416mY5t911P_qvhaIkV4qVGNxZ4gy6X29z5O1V8rxLgSKXrriOZgqj4EmGqW_e-EAQUGqeiFodOyEUQorYMITwL9yuUL6XfOzUg"
            alt="Engine Bay" 
            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0" 
          />
          <div className="absolute bottom-0 left-0 bg-[#0B0B0B] border-t border-r border-white p-4">
            <span className="font-label-caps text-label-caps text-hazard-orange">01 // POWERTRAIN</span>
          </div>
        </motion.div>
        
        {/* Two Stacked Medium Images (Span 4) */}
        <div className="md:col-span-4 flex flex-col gap-gutter bg-white h-[600px] md:h-[600px]">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="h-1/2 bg-[#0B0B0B] relative group overflow-hidden"
          >
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkdZCCgM-eqWywSoaWWl5bItnJt5crccfcXtAIvX0cxao4evFJPSKepJHz8TIgjwEjcXaogZHX_AEDKQ37srufRIgvAQipFSi6j6-vnznoZ124ReNQkVQitKMWOJZFePAXdpSkLXlT7y_p-fF5_H7iWf-nG-Ci3p9CkHAngNoRTzRTOaaKtBMAII3rhg1ownD3QrCY5OK6eEbZGQ2tMCNyI2U9Pm99ViFWU9tAajwlsQxbp0Df0g6HdaH7T1FEF-YGLBKHxfpbFA"
              alt="Suspension Alignment" 
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0" 
            />
            <div className="absolute top-0 right-0 bg-[#0B0B0B] border-b border-l border-white p-2">
              <span className="font-label-caps text-label-caps text-white">02 // ALIGNMENT</span>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="h-1/2 bg-[#0B0B0B] relative group overflow-hidden"
          >
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJiN_81yqWJkEZu8yh7gPixCoesjv_uT6cgSgnsK2UL60iywQrkEUlSophykE6dxZxha9BaDI9F3q4tGCTkulPuCO4hLRCZoOddsftVnvV2XHk2mfbLl1XsbM56Oo96NVwLvfbeHd9CoMbwxZNkzHgsh1BFl2tpmKM6cfsuF8Wd7-kBgJ0znyWxvWOnrusB0cYozQ41hnI_n-4DJaW53t-VR4Zld1RBF_P0FKeFnp6Q20NJye5Yab7yL9D6KYRhk80zw-GsGpi3Q"
              alt="Exterior Detailing" 
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0" 
            />
            <div className="absolute top-0 right-0 bg-[#0B0B0B] border-b border-l border-white p-2">
              <span className="font-label-caps text-label-caps text-white">03 // DETAILING</span>
            </div>
          </motion.div>
        </div>

        {/* Three Horizontal Images (Span 4 each) */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="md:col-span-4 bg-[#0B0B0B] relative group overflow-hidden h-[400px]"
        >
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVaEqMQO2ToPNaY8qAmVfaRjEkR-W5kKfyE7cPYn-GhSLkO7sY7BwSQf9psdP3LSg6A24LCALEvQqFcmhLhoSIn5wqfG-WLyOsqFoto4fK_pgmJpka79NzSsGjXaYBePbtik25YhmfL6R_WqCzZ9pnubVjgJrmpTtrzIqPhPAxyrTCOvvKQV1vuCXRIcjtZx0EToviYGsK6C42jkO97dvKfNlta0BaSAgSlyJ5t8J-VpOEPlC_JJAIMORFxerXT7OZqIwcs_KX2g"
            alt="Wheel and Brakes" 
            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0" 
          />
          <div className="absolute bottom-0 left-0 bg-[#0B0B0B] border-t border-r border-white p-3">
            <span className="font-label-caps text-label-caps text-hazard-orange">04 // BRAKING</span>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="md:col-span-4 bg-[#0B0B0B] relative group overflow-hidden h-[400px]"
        >
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuATI48WXddykhyYfRAgB2_UB1FAU8UNb_ljbnXSDDaVFDXlJpVjdH8juKnp18dMHmSspewI_6oDtO3xfw0Iq6dsdftzHOqyV8omZX3mMrbgLFNTgGR5ybKCoTk1qXX31Agd2fhMlZJA4ARDQyqRy25-SJevzgkZW_E1EXK2rGgmpvKihmEaHUbZnjT1XhoObdOsLmlCOySvy6s3GvliJQDEFeG2Oxdr764Mi0qmzc1em8kKVJUL7ra1X3ND6MArUJSyrqNvaS_6Og"
            alt="Interior Detailing" 
            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0" 
          />
          <div className="absolute bottom-0 left-0 bg-[#0B0B0B] border-t border-r border-white p-3">
            <span className="font-label-caps text-label-caps text-white">05 // CABIN</span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
          className="md:col-span-4 bg-[#0B0B0B] relative group overflow-hidden h-[400px] flex items-center justify-center p-8 text-center border-t md:border-t-0 border-white hover:bg-hazard-orange hover:text-[#0B0B0B] transition-colors duration-300 cursor-pointer text-white"
        >
          <div className="flex flex-col items-center gap-4">
            <ArrowRight size={48} />
            <span className="font-headline-md text-headline-md uppercase">VIEW FULL ARCHIVE</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
