"use client";

import Hero from "../components/hero";
import  About  from "../components/about/about";
import Projects from "../components/projects/projects";
import TechStack from "@/components/techStack";
import Contact from "@/components/contact";

export default function Home() {

  return (
    <>
    <Hero />
    <About />
    <Projects />
    <TechStack />
    <Contact />
    
    </>
  );
}