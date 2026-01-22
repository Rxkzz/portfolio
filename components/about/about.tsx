"use client";
import { useState, useRef, useEffect } from "react";
import { ArrowUpRight, GitBranch, Terminal, FileUser } from "lucide-react";
import { Counter } from "./Counter";
import { ProfileCard } from "./ProfileCard";
import { useTypingEffect } from "../../hooks/useTypingEffect";
import { useGitHubData } from "../../hooks/useGitHubData";

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHover, setIsHover] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  
  const githubData = useGitHubData();
  const displayText = useTypingEffect("M RIZKI AL HABSI", isHover, isVisible);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="About" ref={sectionRef} className="py-32 px-6 relative overflow-hidden text-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-24 items-start">
          
          <ProfileCard isVisible={isVisible} onHoverStateChange={setIsHover} />

          <div className={`space-y-2 transition-all duration-1000 delay-300 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <div>
              <span className="text-indigo-500 font-mono tracking-[0.4em] text-xs mb-4 block uppercase font-bold">01 — Who Am I</span>
              <div className="relative min-h-[160px] md:min-h-[200px] lg:min-h-[240px]">
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-[1.1]">
                  <span className="mr-4">{displayText}</span>
                  {!isHover && <span className="animate-pulse inline-block w-[4px] h-[0.8em] bg-indigo-500" />}
                </h2>
              </div>
            </div>

            <div className="space-y-6 text-slate-400 text-lg">
              <p>
                I am a <span className="text-white font-semibold border-b-2 border-indigo-500">Junior Fullstack Developer</span> focused on building reliable web applications. I enjoy the process of solving logic puzzles and transforming them into clean, user-friendly interfaces.
              </p>
              <p>My approach is simple: I build, I learn, and I improve. I prioritize <span className="text-indigo-400 italic font-medium">writing readable code</span> and understanding web development fundamentals to ensure every project is easy to maintain.</p>
            </div>

            <div className="grid grid-cols-2 gap-10 pt-8 border-t border-white/10">
              <StatItem icon={<GitBranch size={18} />} label="Commits this year" value={githubData.commits} loading={githubData.loading} />
              <StatItem icon={<Terminal size={18} />} label="Projects built" value={githubData.repos} loading={githubData.loading} />
            </div>

            <div className="flex flex-wrap gap-4 pt-6">
              <a href="/cv-rizki.pdf" download className="flex items-center gap-3 px-8 py-4 bg-white text-black rounded-2xl font-bold hover:bg-indigo-600 hover:text-white transition-all group">
                <FileUser size={20} />
                Download Resume
                <ArrowUpRight size={18} className="opacity-50 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


function StatItem({ icon, label, value, loading }: any) {
  return (
    <div className="group">
      <div className="flex items-baseline gap-1 text-indigo-400">
        {icon}
        <h4 className="text-white text-5xl font-black group-hover:text-indigo-400 transition-colors italic">
          <Counter value={value} loading={loading} />
        </h4>
      </div>
      <p className="text-[10px] text-slate-500 uppercase font-black tracking-[0.2em] mt-2">{label}</p>
    </div>
  );
}