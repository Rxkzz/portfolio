import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MRizkiAlHabsi | Portfolio",
  description: "Fullstack Developer & Visionary",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#050506] text-slate-200 overflow-x-hidden`}
      >
        <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
          <div 
            className="absolute top-[-5%] left-[-5%] md:top-[-10%] md:left-[-10%] 
                       w-[80%] h-[50%] md:w-[50%] md:h-[50%] 
                       bg-indigo-600/20 md:bg-indigo-600/10 
                       rounded-full blur-[80px] md:blur-[120px] animate-pulse" 
          />
          
       
          <div 
            className="absolute bottom-[-5%] right-[-5%] md:bottom-[-10%] md:right-[-10%] 
                       w-[80%] h-[50%] md:w-[50%] md:h-[50%] 
                       bg-violet-600/20 md:bg-violet-600/10 
                       rounded-full blur-[80px] md:blur-[120px] animate-pulse" 
            style={{ animationDuration: '8s' }}
          />
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-indigo-500/[0.02] blur-[100px] md:hidden" />
        </div>

        <div className="relative z-10 min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}