"use client";

import { ChevronRight, Sparkles } from "lucide-react";
import { navLinks } from "../data/navLinks";
import { useState, useEffect, } from "react";

export default function Hero() {
    const [open, setOpen] = useState(false);
    const scrollTo = (id: string) => {
        const el = document.getElementById(id);
        if (!el) return;
        window.scrollTo({
          top: el.offsetTop - 80,
          behavior: "smooth",
        });
        setOpen(false);
      };
      const projectLink = navLinks.find((l) => l.name === "Project");
  return (
    <section id="home" className="relative min-h-screen flex items-center px-6 pt-20 overflow-hidden">
        <div className="max-w-6xl mx-auto w-full">
          <div className="animate-on-scroll active text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 glass rounded-full mb-8 border-indigo-500/20">
              <Sparkles size={14} className="text-indigo-400" />
              <span className="text-[10px] font-bold tracking-[0.3em] text-indigo-300 uppercase italic">Fullstack Developer & Visionary</span>
            </div>
            <h1 className="text-6xl md:text-[7.5rem] font-black text-white leading-[0.9] mb-10 tracking-tighter">
                BUILDING <br />
              <span className="bg-gradient-to-r from-indigo-600 via-indigo-300 to-indigo-500 bg-clip-text text-transparent">DIGITAL EXPERIENCES.</span>
            </h1>
            
            
            <div className="flex flex-col lg:flex-row items-center gap-10">
               <p className="text-slate-400 text-xl max-w-lg font-light leading-relaxed">
               I design and develop modern web applications with clean architecture, 
              scalable systems, and a strong focus on user experience.
               </p>
               <div className="flex gap-4">

                  {projectLink && (
                    <button
                      onClick={() => scrollTo(projectLink.id)}
                      className="bg-white text-black px-10 py-5 rounded-2xl font-black hover:bg-indigo-600 hover:text-white transition-all flex items-center gap-3 shadow-2xl shadow-white/5"
                    >
                      VIEW PROJECT <ChevronRight size={18} />
                    </button>
                  )}
               </div>
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-0 z-0 hidden lg:block">

<div className="absolute -top-32 -left-32 w-[350px] h-[350px] glass rounded-full border-indigo-500/10 blur-[1px] animate-float-slow" />

<div className="absolute top-24 right-[-120px] w-[300px] h-[300px] glass rounded-full border-violet-500/10 animate-float" />

<div className="absolute bottom-24 right-24 w-[160px] h-[160px] glass rounded-full border-indigo-500/10 animate-float-slow" />

</div>
      </section>
  );
}