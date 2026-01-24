"use client";

import { useState, useEffect, } from "react";
import { Menu, X, Cpu } from "lucide-react";
import { navLinks } from "../../data/navLinks";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    window.scrollTo({
      top: el.offsetTop - 80,
      behavior: "smooth",
    });
    setOpen(false);
  };

  return (
    <nav
    className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? "py-3" : "py-6"
    }`}
  >
    <div className="max-w-6xl mx-auto px-5">
      <div className="glass rounded-2xl px-6 py-3 flex items-center justify-between border-white/10 shadow-2xl">
        
        {/* Logo */}
        <div
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => scrollTo("home")}
        >
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform">
            <Cpu size={20} className="text-white" />
          </div>
          <span className="font-black text-xl tracking-tighter text-white">
            AL.
          </span>
        </div>
  
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10 text-[11px] font-black uppercase tracking-[0.2em] font-sans">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="text-slate-400 hover:text-white transition-all relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-500 transition-all group-hover:w-full"></span>
            </button>
          ))}
          <button
            onClick={() => scrollTo("Contact")}
            className="bg-white text-black px-5 py-2.5 rounded-xl hover:bg-indigo-500 hover:text-white transition-all font-black text-[10px]"
          >
            HIRE ME
          </button>
        </div>
  
        {/* Mobile Button */}
        <button
          className="md:hidden text-white p-2 glass rounded-lg"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
  
      {/* Mobile Menu */}
      <div
  className={`md:hidden absolute left-5 right-5 mt-3 glass rounded-2xl overflow-hidden transition-all duration-500 ease-in-out ${
    isMenuOpen
      ? "max-h-[450px] opacity-100 py-6 border-white/10"
      : "max-h-0 opacity-0 pointer-events-none"
  }`}
>
  <div className="flex flex-col gap-2 px-6 text-center">
    {navLinks.map((link) => (
      <button
        key={link.id}
        onClick={() => scrollTo(link.id)}
        className="
          text-sm font-black uppercase tracking-[0.25em]
          text-slate-300
          py-3 rounded-xl
          transition-all duration-300
          hover:text-white
          hover:bg-white/5
          hover:scale-[1.03]
          active:scale-[0.97]
        "
      >
        {link.name}
      </button>
    ))}

    <button
      onClick={() => scrollTo("Contact")}
      className="
        mt-4
        w-full bg-indigo-600 text-white
        py-4 rounded-xl
        font-black text-xs tracking-[0.3em]
        transition-all
        hover:bg-indigo-500
        hover:scale-[1.02]
        active:scale-[0.96]
      "
    >
      START PROJECT
    </button>
  </div>
</div>

    </div>
  </nav>
  
  );
}
