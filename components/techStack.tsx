"use client";

import React from "react";
import { motion } from "framer-motion";
import { techStack } from "@/data/techStack";

export default function TechStack() {
  const marqueeItems = [...techStack, ...techStack, ...techStack, ...techStack];

  return (
    <section id="Technology" className="py-24 relative bg-transparent overflow-hidden w-full">
     
      <div className="max-w-7xl mx-auto px-6 relative z-20 mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4 max-w-2xl"
          >
            <span className="inline-block px-4 py-1.5 rounded-sm border-l-2 border-indigo-500 bg-indigo-500/5 text-[10px] font-bold tracking-[0.3em] text-indigo-500 uppercase">
              Expertise
            </span>
            <h3 className="text-5xl md:text-7xl font-black text-slate-200 tracking-tighter leading-[0.9]">
              CORE <span className="text-transparent bg-clip-text bg-gradient-to-br from-indigo-400 via-slate-600 to-white">TECHNOLOGIES.</span>
            </h3>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-slate-400 text-xs md:text-right max-w-[200px] font-medium leading-relaxed uppercase tracking-widest"
          >
            Focused on high-performance digital experiences.
          </motion.p>
        </div>
      </div>

    
      <div className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] py-12 select-none overflow-hidden">
        
      
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full -z-10 pointer-events-none opacity-[0.03]">
          <motion.div 
            animate={{ x: [0, -1920] }}
            transition={{ 
              x: { repeat: Infinity, repeatType: "loop", duration: 40, ease: "linear" }
            }}
            className="flex whitespace-nowrap"
          >
            {[1, 2, 3].map((i) => (
              <span key={i} className="text-[18rem] font-black italic tracking-tighter text-slate-500 pr-20 uppercase">
                INNOVATE • SCALE • DEPLOY • INNOVATE • SCALE • DEPLOY •
              </span>
            ))}
          </motion.div>
        </div>

     
        <div className="flex overflow-hidden">
          <motion.div 
            animate={{ x: [0, -1920] }} 
            transition={{ 
              x: { repeat: Infinity, repeatType: "loop", duration: 40, ease: "linear" }
            }}
            whileHover={{ transition: { duration: 80 } }} 
            className="flex gap-4 pr-4"
          >
            {marqueeItems.map((tech, index) => (
              <motion.div
                key={`${tech.name}-${index}`}
                whileHover={{ 
                  scale: 1.02,
                  y: -5,
                  backgroundColor: "rgba(255, 255, 255, 1)",
                }}
                className="flex items-center gap-5 min-w-[280px] bg-white/5 border border-slate-200/50 transition-shadow duration-300 rounded-none px-8 py-6 group/card cursor-pointer hover:shadow-[8px_8px_0px_0px_rgba(99,102,241,1)] hover:border-indigo-500"
              >
                <div className="p-2 filter grayscale group-hover/card:grayscale-0 transition-all duration-500 transform group-hover/card:scale-110">
                  {tech.icon}
                </div>
                <div className="flex flex-col">
                  <h4 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
                    {tech.name}
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 opacity-0 group-hover/card:opacity-100 transition-opacity" />
                  </h4>
                  <div className="flex items-center gap-2">
                    <motion.div 
                      className="h-[1px] w-4 bg-slate-300"
                      whileHover={{ width: 32 }}
                    />
                    <span className="text-[9px] font-bold text-slate-400 group-hover/card:text-indigo-500 uppercase tracking-widest transition-colors">
                      {tech.level}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.3 }}
        className="mt-20 max-w-7xl mx-auto px-6 flex justify-between items-center"
      >
        <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-slate-200" />
        <div className="mx-6 text-[10px] font-black tracking-[1em] text-slate-300 uppercase">
          Continuous Learning
        </div>
        <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-slate-200" />
      </motion.div>
    </section>
  );
}