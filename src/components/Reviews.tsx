"use client";
import { motion } from "framer-motion";
import { Star, StarHalf, MapPin, Phone } from "lucide-react";

export default function Reviews() {
  return (
    <section id="reviews" className="flex flex-col bg-background relative z-20 pt-section-gap">
      {/* Split Screen Section */}
      <div className="flex-grow grid grid-cols-1 md:grid-cols-2 border-y brutalist-border-t brutalist-border-b">
        
        {/* Left Side: Massive Score */}
        <div className="flex flex-col justify-center items-center p-container-padding md:brutalist-border-r brutalist-border-b md:border-b-0 min-h-[512px] md:min-h-0 bg-surface-container-lowest relative overflow-hidden">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center relative z-10"
          >
            <span className="font-label-caps text-label-caps tracking-widest uppercase mb-4 block text-secondary">OVERALL RATING</span>
            <h1 className="font-headline-xl text-[120px] md:text-[200px] leading-none tracking-tighter text-hazard-orange drop-shadow-2xl">4.9</h1>
            <div className="flex justify-center gap-1 mt-4 text-hazard-orange">
              <Star fill="currentColor" strokeWidth={0} size={32} />
              <Star fill="currentColor" strokeWidth={0} size={32} />
              <Star fill="currentColor" strokeWidth={0} size={32} />
              <Star fill="currentColor" strokeWidth={0} size={32} />
              <StarHalf fill="currentColor" strokeWidth={0} size={32} />
            </div>
            <p className="font-body-md text-body-md text-secondary mt-4 uppercase tracking-wider">BASED ON 342 REVIEWS</p>
          </motion.div>
        </div>

        {/* Right Side: Scrolling Reviews */}
        <div className="h-[512px] md:h-[calc(100vh-280px)] overflow-y-auto reviews-scroll bg-surface relative">
          
          {/* Featured Review */}
          <div className="p-8 brutalist-border-b bg-surface-container-high relative">
            <div className="absolute top-0 right-0 p-2 bg-hazard-orange text-surface-dim font-label-caps text-label-caps brutalist-border-b brutalist-border-l">FEATURED</div>
            <div className="flex gap-2 mb-4 text-hazard-orange">
              <Star fill="currentColor" strokeWidth={0} size={24} />
              <Star fill="currentColor" strokeWidth={0} size={24} />
              <Star fill="currentColor" strokeWidth={0} size={24} />
              <Star fill="currentColor" strokeWidth={0} size={24} />
              <Star fill="currentColor" strokeWidth={0} size={24} />
            </div>
            <p className="font-headline-md text-headline-md mb-6">"Anthony worked fast and fixed what others couldn't."</p>
            <p className="font-body-lg text-body-lg text-secondary mb-4">I took my M3 to three different shops in Miami. None of them could diagnose the misfire under heavy load. Anthony found a cracked intake manifold seal in 15 minutes. Pure technical execution.</p>
            <p className="font-label-caps text-label-caps uppercase text-hazard-orange">— Yolonda J. // BMW M3</p>
          </div>

          {/* Regular Review 1 */}
          <div className="p-8 brutalist-border-b hover:bg-surface-container-low transition-colors duration-300">
            <div className="flex gap-2 mb-4 text-white">
              <Star fill="currentColor" strokeWidth={0} size={20} />
              <Star fill="currentColor" strokeWidth={0} size={20} />
              <Star fill="currentColor" strokeWidth={0} size={20} />
              <Star fill="currentColor" strokeWidth={0} size={20} />
              <Star fill="currentColor" strokeWidth={0} size={20} />
            </div>
            <p className="font-body-lg text-body-lg text-on-surface mb-4">Precision alignment for track day. These guys understand suspension geometry better than the dealership.</p>
            <p className="font-label-caps text-label-caps uppercase text-secondary">— Marcus T. // Porsche 911 GT3</p>
          </div>

          {/* Regular Review 2 */}
          <div className="p-8 brutalist-border-b hover:bg-surface-container-low transition-colors duration-300">
            <div className="flex gap-2 mb-4 text-white">
              <Star fill="currentColor" strokeWidth={0} size={20} />
              <Star fill="currentColor" strokeWidth={0} size={20} />
              <Star fill="currentColor" strokeWidth={0} size={20} />
              <Star fill="currentColor" strokeWidth={0} size={20} />
              <Star size={20} />
            </div>
            <p className="font-body-lg text-body-lg text-on-surface mb-4">Honest pricing on a full brake rebuild. The waiting area is sparse, but I'm paying for engineering, not espresso.</p>
            <p className="font-label-caps text-label-caps uppercase text-secondary">— David R. // Audi RS6</p>
          </div>

          {/* Regular Review 3 */}
          <div className="p-8 brutalist-border-b hover:bg-surface-container-low transition-colors duration-300">
            <div className="flex gap-2 mb-4 text-white">
              <Star fill="currentColor" strokeWidth={0} size={20} />
              <Star fill="currentColor" strokeWidth={0} size={20} />
              <Star fill="currentColor" strokeWidth={0} size={20} />
              <Star fill="currentColor" strokeWidth={0} size={20} />
              <Star fill="currentColor" strokeWidth={0} size={20} />
            </div>
            <p className="font-body-lg text-body-lg text-on-surface mb-4">Routine oil service and fluid flush completed exactly on schedule. Professional from start to finish.</p>
            <p className="font-label-caps text-label-caps uppercase text-secondary">— Elena V. // Mercedes AMG GT</p>
          </div>

        </div>
      </div>

      {/* Map & Call CTA Section */}
      <div className="h-[200px] flex flex-col md:flex-row brutalist-border-b">
        <div className="w-full md:w-2/3 h-[150px] md:h-full relative brutalist-border-b md:brutalist-border-b-0 md:brutalist-border-r grayscale contrast-150 group overflow-hidden">
          <img 
            alt="Map of Miami" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWMywyBBz86AFrsY8PDHs1AjzuuTaKBQTd6sP9RDEozc1Shz5jWVTmceuH2fbDyyV52eZrvWlt-pnHKRMAEALnov7FrTCd1NvHQ50o5-rP1MR5QFPCH_mnGMOWsWhRLQm9RHAuT9jfeOSIAbz6WVE_skC1JrWWWR3cF2U5iWNJozv1E6qa1HiRy-qmCSnJ__BSiTOhl2FKgurCx4OTlR0YdpemXTBdsv5z0fRi5JL_gEBVgUVMCcyknb8qJytupype2MRAniVvIA"
          />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none bg-black/30 group-hover:bg-black/10 transition-colors duration-300">
            <div className="bg-surface-container-high p-2 brutalist-border flex items-center gap-2 shadow-2xl">
              <MapPin className="text-hazard-orange" />
              <span className="font-label-caps text-label-caps text-white">MIAMI HQ</span>
            </div>
          </div>
        </div>
        <div className="w-full md:w-1/3 flex items-stretch">
          <button className="w-full h-full bg-white text-surface-dim font-headline-lg text-headline-lg hover-hazard transition-colors flex items-center justify-center gap-4 uppercase">
            <Phone size={48} />
            CALL NOW
          </button>
        </div>
      </div>
    </section>
  );
}
