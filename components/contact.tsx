"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue } from "framer-motion";
import { Mail, Phone, Send, ArrowUpRight, CheckCircle2, Globe, AlertCircle, RefreshCcw } from "lucide-react";
import emailjs from "emailjs-com";
import { contactLinks } from "@/data/contact";

const Magnetic = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current?.getBoundingClientRect() || { height: 0, width: 0, left: 0, top: 0 };
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    x.set(middleX * 0.3);
    y.set(middleY * 0.3);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
    >
      {children}
    </motion.div>
  );
};

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "", _honeypot: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const xLeft = useTransform(scrollYProgress, [0, 1], [100, -800]);
  const xRight = useTransform(scrollYProgress, [0, 1], [-800, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formState._honeypot) {
      console.warn("Spam detected");
      return;
    }

    setIsSubmitting(true);
    setStatus("idle");
  
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          from_name: formState.name,
          from_email: formState.email,
          message: formState.message,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );
  
      setStatus("success");
      setFormState({ name: "", email: "", message: "", _honeypot: "" });
      
      setTimeout(() => setStatus("idle"), 8000);
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section 
      ref={containerRef}
      id="Contact" 
      className="py-32 relative bg-transparent overflow-hidden w-full text-white selection:bg-indigo-500/30 font-sans"
    >
      <motion.div style={{ opacity }} className="absolute inset-0 pointer-events-none flex flex-col justify-center space-y-[-5rem] md:space-y-[-10rem]">
        <motion.h2 style={{ x: xLeft }} className="text-[12rem] md:text-[24rem] font-black whitespace-nowrap opacity-[0.03] tracking-tighter uppercase italic text-indigo-500">
          CONNECT • REACH OUT • INQUIRY •
        </motion.h2>
        <motion.h2 style={{ x: xRight }} className="text-[12rem] md:text-[24rem] font-black whitespace-nowrap opacity-[0.03] tracking-tighter uppercase italic outline-text">
          PARTNERSHIP • FUTURE • SYNERGY •
        </motion.h2>
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">

          <div className="lg:col-span-5 flex flex-col justify-between py-4">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-3 mb-8">
                <span className="h-[1px] w-8 bg-indigo-500" />
                <span className="text-[10px] font-bold tracking-[0.5em] text-indigo-400 uppercase">Contact System v2.0</span>
              </div>
              <h3 className="text-7xl md:text-8xl font-bold tracking-tighter leading-none mb-10">
                HAVE A <br /> 
                <span className="italic font-light text-slate-500">VISION?</span>
              </h3>
              <p className="text-slate-400 text-xl font-light leading-relaxed max-w-lg mb-12">
                Let's turn your abstract ideas into a <span className="text-white font-medium">high-fidelity digital reality</span>. Currently open for new ventures.
              </p>
            </motion.div>

            
            <div className="space-y-4">
              {contactLinks.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.link}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="group flex items-center justify-between p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-indigo-500/50 transition-all duration-500"
                >
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-slate-900 border border-slate-800 text-indigo-400 group-hover:scale-110 group-hover:bg-indigo-500 group-hover:text-white transition-all duration-500">
                    {React.isValidElement(item.icon) ? React.cloneElement(item.icon as React.ReactElement<{ size?: number }>, { size: 20 }) : item.icon}
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{item.label}</p>
                      <p className="text-lg font-medium tracking-tight">{item.value}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-slate-700 group-hover:text-indigo-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </motion.a>
              ))}
            </div>
          </div>

          
          <div className="lg:col-span-7 relative flex items-center">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="w-full relative"
            >
             
              <div className="absolute -inset-0.5 bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-[2.5rem] opacity-20 blur-2xl group-hover:opacity-40 transition duration-1000" />
              
              <div className="relative bg-[#0a0f1d]/80 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 md:p-14 overflow-hidden min-h-[500px] flex flex-col justify-center">
                
                <AnimatePresence mode="wait">
                  {status === "success" ? (
                    <motion.div 
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="text-center py-10"
                    >
                      <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 size={40} />
                      </div>
                      <h4 className="text-3xl font-bold mb-4">Message Sent!</h4>
                      <p className="text-slate-400 max-w-sm mx-auto mb-8">
                        Thank you for reaching out. I'll get back to you within 24 hours.
                      </p>
                      <button 
                        onClick={() => setStatus("idle")}
                        className="text-indigo-400 hover:text-white transition-colors text-sm uppercase tracking-widest font-bold"
                      >
                        Send another message
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-10">
                      <div className="hidden">
                        <input 
                          type="text" 
                          autoComplete="off" 
                          value={formState._honeypot} 
                          onChange={(e) => setFormState({...formState, _honeypot: e.target.value})} 
                          tabIndex={-1} 
                        />
                      </div>

                      <div className="space-y-6">
                        <motion.div 
                          className="group relative"
                          whileHover={{ x: 5 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2 transition-colors group-focus-within:text-indigo-400">Full Name</label>
                          <input 
                            type="text" required placeholder="What's your name?"
                            className="w-full bg-transparent border-b border-white/10 py-3 focus:outline-none focus:border-indigo-500 transition-all text-xl placeholder:text-slate-700 focus:placeholder:text-slate-500"
                            value={formState.name}
                            onChange={(e) => setFormState({...formState, name: e.target.value})}
                          />
                        </motion.div>

                        <motion.div 
                          className="group relative"
                          whileHover={{ x: 5 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2 transition-colors group-focus-within:text-indigo-400">Email Address</label>
                          <input 
                            type="email" required placeholder="Where should I reply?"
                            className="w-full bg-transparent border-b border-white/10 py-3 focus:outline-none focus:border-indigo-500 transition-all text-xl placeholder:text-slate-700 focus:placeholder:text-slate-500"
                            value={formState.email}
                            onChange={(e) => setFormState({...formState, email: e.target.value})}
                          />
                        </motion.div>

                        <motion.div
                          className="group relative"
                          whileHover={{ x: 5 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2 transition-colors group-focus-within:text-indigo-400">Project Brief</label>
                          <textarea 
                            rows={4} required placeholder="Tell me about your vision..."
                            className="w-full bg-transparent border-b border-white/10 py-3 focus:outline-none focus:border-indigo-500 transition-all text-xl resize-none placeholder:text-slate-700 focus:placeholder:text-slate-500"
                            value={formState.message}
                            onChange={(e) => setFormState({...formState, message: e.target.value})}
                          />
                        </motion.div>
                      </div>

                    
                      {status === "error" && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="flex items-center gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
                        >
                          <AlertCircle size={18} />
                          <span>Oops! Something went wrong. Please try again or email directly.</span>
                        </motion.div>
                      )}

                      <Magnetic>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className={`w-full group relative py-6 rounded-full font-bold tracking-[0.2em] uppercase overflow-hidden transition-all duration-500 ${
                            status === "error" ? 'bg-red-500 text-white' : 'bg-white text-black hover:bg-indigo-600 hover:text-white'
                          }`}
                        >
                          <AnimatePresence mode="wait">
                            {isSubmitting ? (
                              <motion.div key="loading" initial={{ y: 20 }} animate={{ y: 0 }} exit={{ y: -20 }} className="flex justify-center">
                                <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                              </motion.div>
                            ) : status === "error" ? (
                              <motion.div key="error-btn" initial={{ y: 20 }} animate={{ y: 0 }} exit={{ y: -20 }} className="flex items-center justify-center gap-2">
                                <RefreshCcw size={16} /> RETRY CONNECTION
                              </motion.div>
                            ) : (
                              <motion.div key="idle-btn" initial={{ y: 20 }} animate={{ y: 0 }} exit={{ y: -20 }} className="flex items-center justify-center gap-2">
                                ESTABLISH CONNECTION <Send size={16} />
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </button>
                      </Magnetic>
                    </form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .outline-text {
          -webkit-text-stroke: 1px rgba(99, 102, 241, 0.2);
          color: transparent;
        }
      `}</style>
    </section>
  );
}