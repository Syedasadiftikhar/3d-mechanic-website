"use client";
import { motion } from "framer-motion";

const services = [
  {
    num: "01",
    title: "ALIGNMENT",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDH1smUnkVlq73U_R7iXOszrmW-uuA5NbXekoFtVs0e6xBrcEvZsZ4tne6qe4QKgo-rIvjQM-8v8pUnJU-zlHy64tytxnVpl_YBTSMTAPCghIoBgih_fDCiJ_31-bJXR93b5pn-xUIvmJnOdnsjpWmCT8jq9zOlDiX1fsMp9gqYdqT8CtYLVmJrJN7RmGmuguvWxuW065FRxpOO60i4azc0dks8zwnj4SH0wcDQK5YZ2p2NLPg4XXCn00cAmtoO0cMD9PJPU-ZsmQ",
  },
  {
    num: "02",
    title: "BRAKES",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDlxiTgfvw2xUUMQt3QrXwQRtu8jEjsakuvS4wRQOTdhy-DYopF9B1a5E4fkmR52EGGY1API684qDzeMnSC-M5yIC1geMFlxYSL0bJh6AEB_MX_dWylq4Lf0oa25aHTHN1Bxm-FgdMWKQ44sjaL3MmpMHeZ0YhOFZASu6_3OagWwWZACcwGaplJvY3vf53F3CHz89UYscaxKmwBVcInLG0qP3vKqdiKcKpgPBZ26n9PEttWWEPpo9Ixp812h-24rFj_AQKRFvPygQ",
  },
  {
    num: "03",
    title: "DIAGNOSTICS",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCt2ISKLejwJzYReFCwKf8ItYxFe88IyIXGpiMkzWOBcTDuJr1yHtuSdtrcdLn9IN6VdCiONGvMh-nZnsEoPZt-rOnbFyVEaLVfFNKuBew8BjOiaaqmDm9g6Xj1C6CSABsydpiKi15I7fU0oxiUQZMjFH6oXy7eB9XKdU5lBBj6EZYrIXPEPbvb-DG2D0ks_yeQ5IJMkHxprxbDlgvhnkEIjAZmBcHmAeYy1_RyEI9ydsGMHL8ZSLUpYOjc2wZW2qL1YLWTwZi51w",
  },
  {
    num: "04",
    title: "OIL SERVICE",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCMI_folMP4fQxxVKVKL7j8R4n3ZA6UgvFsZfA2qFCHgwhStAHJ33sSWr8inTZKYTZvT270EkovtRcVr_dOfzh3oujGEulXYc6CR2I3_hWPkWEp91Yg6gBVsotVJnN9YA32qYuT7CSIv7QI1u-pIVYBXNdOglrV56PsdpIIWUGBm6bLO0GgJvOXVpFDPEYoeazWx4YlKZ-Hv76jo2AcSues89Gm323HsTQBdjnJCMIU8bGnLEnZ-ifyjsxkgSMUSQReLf9vuBTu_A",
  }
];

export default function Services() {
  return (
    <section id="services" className="flex flex-col p-container-padding gap-container-padding bg-background relative z-20">
      <header className="w-full border-b border-outline pb-container-padding pt-margin-page">
        <motion.h1 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="font-headline-xl text-headline-xl text-on-background uppercase"
        >
          Services
        </motion.h1>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter bg-outline border border-outline w-full h-auto lg:h-[819px] min-h-[600px]">
        {services.map((srv, idx) => (
          <motion.article 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            key={srv.num} 
            className="group relative bg-surface flex flex-col overflow-hidden h-[400px] lg:h-full cursor-pointer"
          >
            <img 
              className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" 
              src={srv.img} 
              alt={srv.title} 
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500"></div>
            
            <div className="relative z-10 flex flex-col justify-between h-full p-container-padding">
              <div className="self-start bg-background brutalist-border px-3 py-1 group-hover:bg-hazard-orange group-hover:text-black transition-colors duration-300">
                <span className="font-headline-md text-headline-md text-on-background group-hover:text-surface-dim">{srv.num}</span>
              </div>
              <div className="self-start bg-background brutalist-border px-4 py-2 mt-auto group-hover:bg-hazard-orange group-hover:text-black transition-colors duration-300">
                <h2 className="font-headline-md text-headline-md text-on-background group-hover:text-surface-dim uppercase">{srv.title}</h2>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
