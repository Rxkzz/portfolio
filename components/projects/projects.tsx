"use client";
import { useState, useEffect, useRef } from "react";
import { Github, Globe, Code2, ArrowUpRight, Folder } from "lucide-react";
import { projectsData } from "@/data/projects";

export default function Projects() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section 
      id="Project" 
      ref={sectionRef}
      className="py-32 px-6 relative"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div className={`transition-all duration-1000 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <h2 className="text-7xl md:text-9xl font-black text-white/5 absolute -top-12 md:-top-20 left-0 select-none tracking-tighter">
              PROJECTS
            </h2>
            <div className="relative">
              <span className="text-indigo-500 font-mono tracking-[0.4em] text-xs uppercase font-bold mb-4 block">
                Selected Work
              </span>
              <h3 className="text-5xl md:text-7xl font-black text-white tracking-tighter">
                FEATURED <span className="text-indigo-500 italic">WORKS</span>.
              </h3>
            </div>
          </div>
          
          <p className={`max-w-sm text-slate-400 text-lg transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Showcasing a blend of <span className="text-white italic">clean code</span> and functional design.
          </p>
        </div>

       
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <div
              key={project.id}
              className={`group relative transition-all duration-1000 transform ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
           
              <div className="glass h-full rounded-[2rem] p-8 flex flex-col border border-white/5 hover:border-indigo-500/30 transition-all duration-500 relative overflow-hidden">
               
                <div className="absolute top-0 right-0 p-6 text-white/5 group-hover:text-indigo-500/10 transition-colors">
                  <Folder size={64} />
                </div>

                <div className="relative z-10 flex flex-col h-full">
                 
                  <div className="flex justify-between items-start mb-10">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all duration-500">
                      <Code2 size={24} />
                    </div>
                    <div className="flex gap-3">
                      <a href={project.github} className="text-slate-500 hover:text-white transition-colors">
                        <Github size={20} />
                      </a>
                      <a href={project.link} className="text-slate-500 hover:text-white transition-colors">
                        <Globe size={20} />
                      </a>
                    </div>
                  </div>

                 
                  <div className="flex-grow">
                    <h4 className="text-2xl font-black text-white mb-3 tracking-tight group-hover:text-indigo-400 transition-colors">
                      {project.title}
                    </h4>
                    <p className="text-slate-400 text-sm leading-relaxed mb-8">
                      {project.description}
                    </p>
                  </div>

                 
                  <div className="mt-auto pt-6 border-t border-white/5 flex flex-col gap-6">
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span key={`${project.id}-${t}`} className="text-[10px] uppercase font-bold tracking-tighter px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-500">
                          {t}
                        </span>
                      ))}
                    </div>

                    <a 
                      href={project.link}
                      className="inline-flex items-center gap-2 text-xs font-black text-white uppercase tracking-widest group/btn"
                    >
                      View Project 
                      <ArrowUpRight size={14} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`mt-24 text-center transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <a 
            href="https://github.com/Rxkzz" 
            target="_blank"
            className="inline-flex items-center gap-3 px-10 py-5 bg-white text-black rounded-2xl font-bold hover:bg-indigo-600 hover:text-white transition-all duration-300 group shadow-2xl active:scale-95 uppercase tracking-widest text-sm"
          >
            See More on GitHub
            <Github size={20} className="group-hover:rotate-12 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}