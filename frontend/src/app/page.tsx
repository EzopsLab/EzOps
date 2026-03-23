"use client";

import React from "react";
import Link from "next/link";
import { motion, Variants } from "motion/react";

export default function Web3LandingPage() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { 
        staggerChildren: 0.15,
        delayChildren: 0.2, // Let the video load slightly before the text
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
    show: { 
      opacity: 1, 
      y: 0, 
      filter: "blur(0px)",
      transition: { type: "spring", stiffness: 80, damping: 20 } 
    },
  };

  return (
    <div className="relative min-h-screen w-full bg-black text-white font-[family-name:var(--font-general-sans)] overflow-hidden selection:bg-white/20">
      
      {/* Background Video Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none w-full h-full">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-80"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260217_030345_246c0224-10a4-422c-b324-070b7c0eceda.mp4"
        />
        {/* Soft, deep gradient instead of flat 50% overlay to give it depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/30" />
      </div>

      {/* Content Layer */}
      <div className="relative z-10 w-full min-h-full flex flex-col">
        
        {/* Navbar */}
        <motion.nav 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full flex items-center justify-between px-6 lg:px-[120px] py-[20px] sticky top-0 z-50 backdrop-blur-lg bg-black/10 border-b border-white/5"
        >
          
          <div className="flex items-center gap-[40px]">
            {/* Logo */}
            <div className="text-white font-bold tracking-[0.15em] flex items-center group cursor-pointer" style={{ height: "25px" }}>
              {/* Added a subtle glow behind EZOPS */}
              <span className="absolute text-white/40 blur-md pointer-events-none group-hover:blur-xl transition-all duration-500">
                EZOPS
              </span>
              <span className="relative text-[22px]">EZOPS</span>
            </div>

            {/* Nav Links */}
            <div className="hidden md:flex items-center gap-[36px]">
              {["Get Started", "Developers", "Features", "Resources"].map((label) => (
                <Link 
                  key={label}
                  href="#"
                  className="group flex items-center gap-[12px] text-white/80 text-[14px] font-medium hover:text-white transition-colors"
                >
                  {label}
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none" className="opacity-40 group-hover:opacity-100 transition-opacity">
                    <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
              ))}
            </div>
          </div>

          {/* Nav "Get Started" Pill */}
          <button 
            className="hidden md:block relative rounded-full p-[1px] overflow-hidden group hover:scale-[1.02] active:scale-[0.98] transition-all"
            style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.7), rgba(255,255,255,0.1))" }}
          >
            {/* Inner Black Pill */}
            <div className="relative bg-[#050505] rounded-full px-[28px] py-[10px] flex items-center justify-center">
              {/* White Glow Streak built inside */}
              <div 
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[70%] h-[12px] opacity-70 blur-[8px] rounded-full pointer-events-none group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "linear-gradient(to bottom, rgba(255,255,255,1), transparent)" }}
              />
              <span className="relative z-10 text-white/90 group-hover:text-white text-[14px] font-medium tracking-wide leading-none whitespace-nowrap">
                Get Started
              </span>
            </div>
          </button>
        </motion.nav>

        {/* Hero Body */}
        <motion.main 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="flex-1 flex flex-col items-center justify-center w-full px-6 pt-[100px] lg:pt-[100px] pb-[100px] gap-[36px] text-center max-w-[1000px] mx-auto"
        >
          
          {/* Badge */}
          <motion.div variants={itemVariants}>
            <div 
              className="inline-flex items-center gap-3 rounded-[100px] bg-white/[0.03] backdrop-blur-md px-5 py-2.5 border border-white/10 shadow-[0_4px_24px_-4px_rgba(255,255,255,0.05)]"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-40"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white/90"></span>
              </span>
              <span className="text-[13.5px] font-medium whitespace-nowrap tracking-wide">
                <span className="text-white/60">Introducing</span>
                <span className="text-white/90 ml-1">EzOps CLI v1.0</span>
              </span>
            </div>
          </motion.div>

          {/* Heading */}
          <motion.h1 
            variants={itemVariants}
            className="w-full text-[44px] lg:text-[72px] font-semibold leading-[1.1] tracking-[-0.02em] mx-auto relative group"
            style={{
              background: "linear-gradient(144.5deg, #FFFFFF 28%, rgba(255,255,255,0.3) 95%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {/* Added a back-glow for intense premium depth */}
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 blur-[80px] w-[80%] h-[80%] bg-white/10 -z-10 rounded-full pointer-events-none"></span>
            DevOps at the Speed of Thought
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            variants={itemVariants}
            className="w-full max-w-[620px] text-[17px] font-normal leading-[1.6] text-white/50 mx-auto mt-[-8px] tracking-wide"
          >
            Containerize, deploy, and manage your infrastructure using plain English. EzOps is the AI-native, CLI-first automation platform for teams that ship fast.
          </motion.p>

          {/* CTA Button */}
          <motion.div variants={itemVariants} className="mt-4">
            <button 
              className="relative rounded-full p-[1px] overflow-hidden group hover:scale-[1.03] active:scale-[0.98] transition-all shadow-[0_8px_40px_-12px_rgba(255,255,255,0.4)]"
              style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.9), rgba(255,255,255,0.3))" }} 
            >
              <div className="relative bg-white rounded-full px-[36px] py-[15px] flex items-center justify-center">
                {/* White Glow Streak on top edge */}
                <div 
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-4/5 h-[12px] opacity-100 blur-[6px] rounded-full pointer-events-none"
                  style={{ background: "linear-gradient(to bottom, rgba(255,255,255,1), transparent)" }}
                />
                <span className="relative z-10 text-black text-[15px] font-semibold tracking-wide leading-none whitespace-nowrap">
                  Install EzOps CLI
                </span>
                
                {/* Right Arrow Icon */}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="relative z-10 ml-2 mt-[1px] text-black group-hover:translate-x-1 transition-transform">
                  <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </button>
          </motion.div>

        </motion.main>
      </div>

    </div>
  );
}
