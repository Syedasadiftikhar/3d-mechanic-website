"use client";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 font-['Space_Grotesk'] text-xs uppercase tracking-widest border-t brutalist-border-t grid grid-cols-1 md:grid-cols-2 gap-8 px-12 py-16 w-full mt-section-gap relative z-20">
      <div className="flex flex-col gap-unit">
        <div className="text-lg font-bold text-white mb-4">JC CAR CARE</div>
        <p className="text-white/60">©{new Date().getFullYear()} JC CAR CARE CENTER. ALL RIGHTS RESERVED.</p>
      </div>
      <div className="flex flex-wrap gap-x-8 gap-y-4 md:justify-end">
        <a className="text-white/60 hover:text-hazard-orange underline transition-colors" href="#">DIAGNOSTICS</a>
        <a className="text-white/60 hover:text-hazard-orange underline transition-colors" href="#">ALIGNMENT</a>
        <a className="text-white/60 hover:text-hazard-orange underline transition-colors" href="#">BRAKES</a>
        <a className="text-white/60 hover:text-hazard-orange underline transition-colors" href="#">OIL SERVICE</a>
        <a className="text-white/60 hover:text-hazard-orange underline transition-colors" href="#">MAP</a>
      </div>
    </footer>
  );
}
