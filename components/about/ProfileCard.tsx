"use client";
import { useState, useRef } from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";

interface ProfileCardProps {
  isVisible: boolean;
  onHoverStateChange: (isHover: boolean) => void;
}

export function ProfileCard({ isVisible, onHoverStateChange }: ProfileCardProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHover, setIsHover] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    }
  };

  const setHover = (state: boolean) => {
    setIsHover(state);
    onHoverStateChange(state);
  };

  return (
    <div className={`relative group transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
      <div
        ref={containerRef}
        className="relative z-10 rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl transition-transform duration-500 rotate-2 hover:rotate-0 cursor-none isolate"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onMouseMove={handleMouseMove}
      >
        <Image
          src="/images/about/profile.jpeg"
          alt="M Rizki Al Habsi"
          width={500}
          height={650}
          priority
          className="w-full object-cover aspect-[4/5] grayscale contrast-125 brightness-75 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-all duration-700 ease-out"
        />
        
        {isHover && (
          <div
            className="absolute z-[9999] px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[10px] font-mono tracking-widest text-white uppercase pointer-events-none hidden md:block whitespace-nowrap"
            style={{ left: mousePos.x, top: mousePos.y, transform: 'translate(10px, 10px)' }}
          >
            <span className="inline-flex items-center gap-2">
              <Sparkles size={12} className="text-indigo-400" />
              M Rizki Al Habsi
            </span>
          </div>
        )}
      </div>
      <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-indigo-500/20 rounded-[2.5rem] -z-10 group-hover:translate-x-4 group-hover:translate-y-4 transition-transform duration-700" />
    </div>
  );
}