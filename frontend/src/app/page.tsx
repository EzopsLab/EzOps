"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const FEATURES = [
  { icon: "⚡", label: "AI Containerization" },
  { icon: "🔒", label: "Secure Key Vault" },
  { icon: "🐳", label: "Docker Orchestration" },
  { icon: "🤖", label: "Natural Language DevOps" },
];

const PARTICLES = Array.from({ length: 55 }, (_, i) => ({
  id: i,
  x: (i * 37 + 13) % 100,
  y: (i * 53 + 7) % 100,
  size: (i % 3) + 1,
}));

const comingSoonText = "COMING SOON";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const comingSoonRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);
  const orb3Ref = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(
        [logoRef.current, taglineRef.current, featuresRef.current, formRef.current, badgeRef.current],
        { opacity: 0, y: 40 }
      );
      gsap.set(lettersRef.current, { opacity: 0, y: 60, rotateX: -90 });
      gsap.set([orb1Ref.current, orb2Ref.current, orb3Ref.current], { scale: 0, opacity: 0 });

      const tl = gsap.timeline({ delay: 0.2 });

      tl.to([orb1Ref.current, orb2Ref.current, orb3Ref.current], {
        scale: 1, opacity: 1, duration: 1.8, ease: "power3.out", stagger: 0.2,
      }, 0);
      tl.to(badgeRef.current, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, 0.4);
      tl.to(logoRef.current, { opacity: 1, y: 0, duration: 1.1, ease: "power3.out" }, 0.65);
      tl.to(lettersRef.current, {
        opacity: 1, y: 0, rotateX: 0, duration: 0.65, ease: "back.out(1.4)", stagger: 0.055,
      }, 1.1);
      tl.to(taglineRef.current, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, 1.95);
      tl.to(featuresRef.current, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, 2.2);
      tl.to(formRef.current, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, 2.45);

      gsap.to(orb1Ref.current, { y: -35, x: 22,  duration: 8,  ease: "sine.inOut", repeat: -1, yoyo: true });
      gsap.to(orb2Ref.current, { y: 28,  x: -18, duration: 10, ease: "sine.inOut", repeat: -1, yoyo: true, delay: 1.2 });
      gsap.to(orb3Ref.current, { y: -22, x: 12,  duration: 13, ease: "sine.inOut", repeat: -1, yoyo: true, delay: 2.5 });

      if (particlesRef.current) {
        const dots = particlesRef.current.querySelectorAll<HTMLElement>(".particle-dot");
        dots.forEach((dot, i) => {
          gsap.to(dot, {
            y: ((i % 5) - 2) * 16,
            x: ((i % 3) - 1) * 12,
            opacity: (i % 4) * 0.08 + 0.05,
            duration: 5 + (i % 7),
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            delay: (i % 5) * 0.8,
          });
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    gsap.fromTo(
      formRef.current,
      { scale: 1 },
      { scale: 1.03, duration: 0.15, ease: "power1.out", yoyo: true, repeat: 1 }
    );
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden flex items-center justify-center"
      style={{ background: "#000000", height: "100dvh" }}
    >
      {/* ── Fine grid ─────────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="64" height="64" patternUnits="userSpaceOnUse">
              <path d="M 64 0 L 0 0 0 64" fill="none" stroke="rgba(99,102,241,0.05)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* ── Noise texture overlay ──────────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          opacity: 0.025,
          mixBlendMode: "overlay",
        }}
      />

      {/* ── Particles ─────────────────────────────────────── */}
      <div ref={particlesRef} className="absolute inset-0 pointer-events-none" aria-hidden>
        {PARTICLES.map((p) => (
          <div
            key={p.id}
            className="particle-dot absolute rounded-full"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              background: "#818cf8",
              opacity: 0.1,
            }}
          />
        ))}
      </div>

      {/* ── Ambient orbs ──────────────────────────────────── */}
      <div
        ref={orb1Ref}
        className="absolute pointer-events-none"
        aria-hidden
        style={{
          top: "5%", left: "3%",
          width: "560px", height: "560px",
          background: "radial-gradient(circle, rgba(59,130,246,0.22) 0%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(55px)",
        }}
      />
      <div
        ref={orb2Ref}
        className="absolute pointer-events-none"
        aria-hidden
        style={{
          bottom: "2%", right: "2%",
          width: "620px", height: "620px",
          background: "radial-gradient(circle, rgba(139,92,246,0.18) 0%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(65px)",
        }}
      />
      <div
        ref={orb3Ref}
        className="absolute pointer-events-none"
        aria-hidden
        style={{
          top: "50%", left: "50%",
          transform: "translate(-50%,-50%)",
          width: "860px", height: "860px",
          background: "radial-gradient(circle, rgba(6,182,212,0.07) 0%, transparent 65%)",
          borderRadius: "50%",
          filter: "blur(75px)",
        }}
      />

      {/* ── Main content ──────────────────────────────────── */}
      <main className="relative z-10 flex flex-col items-center text-center px-6 w-full max-w-4xl">

        {/* Badge */}
        <div
          ref={badgeRef}
          className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase"
          style={{
            border: "1px solid rgba(99,102,241,0.35)",
            background: "rgba(99,102,241,0.08)",
            color: "#a5b4fc",
            boxShadow: "0 0 28px rgba(99,102,241,0.35)",
            backdropFilter: "blur(10px)",
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: "#a5b4fc", animation: "pulseDot 2s ease-in-out infinite" }}
          />
          DevOps Automation &bull; Powered by AI
        </div>

        {/* Logo */}
        <div ref={logoRef} className="mb-4">
          <h1
            className="tracking-tight leading-none"
            style={{
              fontSize: "clamp(4.5rem, 13vw, 9.5rem)",
              fontFamily: "var(--font-anton)",
              background: "linear-gradient(135deg,#fff 0%,#a5b4fc 45%,#818cf8 70%,#c4b5fd 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              filter: "drop-shadow(0 0 48px rgba(99,102,241,0.45))",
            }}
          >
            EzOps
          </h1>
          <div
            className="mt-1.5 h-px w-full"
            style={{
              background: "linear-gradient(90deg, transparent, rgba(99,102,241,0.55), transparent)",
            }}
          />
        </div>

        {/* COMING SOON — 3-D letter stagger */}
        <div
          ref={comingSoonRef}
          className="mb-5 flex gap-0.5"
          style={{ perspective: "600px" }}
          aria-label="Coming Soon"
        >
          {comingSoonText.split("").map((char, i) => (
            <span
              key={i}
              ref={(el) => { lettersRef.current[i] = el; }}
              className="inline-block font-bold tracking-widest"
              style={{
                fontSize: "clamp(1.1rem, 3.2vw, 2.4rem)",
                background: char !== " " ? "linear-gradient(180deg,#f1f5f9 0%,#64748b 100%)" : "none",
                WebkitBackgroundClip: char !== " " ? "text" : undefined,
                WebkitTextFillColor: char !== " " ? "transparent" : undefined,
                minWidth: char === " " ? "0.45em" : undefined,
                transformStyle: "preserve-3d",
                letterSpacing: "0.12em",
              }}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </div>

        {/* Tagline */}
        <p
          ref={taglineRef}
          className="mb-7 max-w-lg text-sm md:text-base leading-relaxed"
          style={{ color: "#475569" }}
        >
          Containerize, deploy, and manage your infrastructure using plain
          English. Your terminal, supercharged with AI.
        </p>

        {/* Feature pills */}
        <div ref={featuresRef} className="mb-8 flex flex-wrap justify-center gap-2">
          {FEATURES.map(({ icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium cursor-default"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                color: "#94a3b8",
                backdropFilter: "blur(8px)",
              }}
              onMouseEnter={(e) => {
                gsap.to(e.currentTarget, {
                  borderColor: "rgba(99,102,241,0.50)",
                  background: "rgba(99,102,241,0.12)",
                  duration: 0.25,
                });
              }}
              onMouseLeave={(e) => {
                gsap.to(e.currentTarget, {
                  borderColor: "rgba(255,255,255,0.07)",
                  background: "rgba(255,255,255,0.03)",
                  duration: 0.25,
                });
              }}
            >
              <span>{icon}</span>
              <span>{label}</span>
            </div>
          ))}
        </div>

        {/* Email form */}
        <div ref={formRef} className="w-full max-w-md">
          {submitted ? (
            <div
              className="flex items-center justify-center gap-3 px-6 py-4 rounded-2xl text-sm font-semibold"
              style={{
                background: "rgba(34,197,94,0.07)",
                border: "1px solid rgba(34,197,94,0.25)",
                color: "#4ade80",
              }}
            >
              <span>✓</span>
              <span>You&apos;re on the list! We&apos;ll notify you at launch.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-2.5">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-5 py-3 rounded-xl text-sm outline-none"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.09)",
                  color: "#e2e8f0",
                  backdropFilter: "blur(8px)",
                }}
                onFocus={(e) => {
                  gsap.to(e.currentTarget, {
                    borderColor: "rgba(99,102,241,0.65)",
                    background: "rgba(99,102,241,0.08)",
                    duration: 0.28,
                  });
                }}
                onBlur={(e) => {
                  gsap.to(e.currentTarget, {
                    borderColor: "rgba(255,255,255,0.09)",
                    background: "rgba(255,255,255,0.04)",
                    duration: 0.28,
                  });
                }}
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl text-sm font-semibold cursor-pointer whitespace-nowrap text-white"
                style={{
                  background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
                  border: "1px solid rgba(139,92,246,0.45)",
                  boxShadow: "0 0 28px rgba(99,102,241,0.40), inset 0 1px 0 rgba(255,255,255,0.12)",
                }}
                onMouseEnter={(e) => {
                  gsap.to(e.currentTarget, {
                    scale: 1.05,
                    boxShadow: "0 0 42px rgba(99,102,241,0.65), inset 0 1px 0 rgba(255,255,255,0.14)",
                    duration: 0.22,
                  });
                }}
                onMouseLeave={(e) => {
                  gsap.to(e.currentTarget, {
                    scale: 1,
                    boxShadow: "0 0 28px rgba(99,102,241,0.40), inset 0 1px 0 rgba(255,255,255,0.12)",
                    duration: 0.22,
                  });
                }}
              >
                Notify Me
              </button>
            </form>
          )}
          <p className="mt-2.5 text-xs" style={{ color: "#475569" }}>
            No spam. Early access when we launch.
          </p>
        </div>

        {/* Footer bar */}
        <div
          className="mt-8 flex items-center gap-4 text-xs"
          style={{ color: "#334155" }}
        >
          <span>Built for engineers who move fast</span>
          <span className="w-1 h-1 rounded-full" style={{ background: "#334155" }} />
          <span>CLI-first. AI-native.</span>
          <span className="w-1 h-1 rounded-full" style={{ background: "#334155" }} />
          <span>Open source</span>
        </div>
      </main>
    </div>
  );
}
