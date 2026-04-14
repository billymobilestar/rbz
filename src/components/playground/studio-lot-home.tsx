"use client";

import { useRef, useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import { motion, useMotionValue } from "framer-motion";
import type { Trailer, NewsArticle, Film } from "@/types/database";
import AnimatedHeading from "@/components/playground/animated-heading";
import PosterCard from "@/components/playground/poster-card";
import SectionNav from "@/components/playground/section-nav";

/* ── Helpers ─────────────────────────────────────────── */

function getEmbedUrl(url: string): string {
  const ytMatch = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]+)/);
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=0&rel=0`;
  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch) return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
  return url;
}

const SECTIONS = ["gate", "screening", "posters", "press", "vault"];

/* ── Floating Particles ─────────────────────────────── */

// Seeded pseudo-random to avoid hydration mismatches
function seededRandom(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 49297;
  return x - Math.floor(x);
}

function DustParticles({ count = 20 }: { count?: number }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        x: seededRandom(i * 3 + 1) * 100,
        y: seededRandom(i * 3 + 2) * 100,
        size: seededRandom(i * 3 + 3) * 3 + 1,
        duration: seededRandom(i * 5 + 4) * 8 + 6,
        delay: seededRandom(i * 5 + 5) * 4,
        opacity: seededRandom(i * 5 + 6) * 0.3 + 0.1,
      })),
    [count]
  );

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-primary/30"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={{ y: [-20, -60, -20], x: [0, 15, -10, 0], opacity: [0, p.opacity, 0] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

/* ── Paparazzi Flash Storm ───────────────────────────── */

function PaparazziFlashes() {
  // Generate many flash positions — chaotic, overwhelming, like a red carpet
  const flashes = useMemo(() => {
    const positions = [];
    for (let i = 0; i < 30; i++) {
      positions.push({
        x: seededRandom(i * 7 + 100) * 100,
        y: seededRandom(i * 7 + 101) * 70 + 5,
        size: seededRandom(i * 7 + 102) * 40 + 20,
        delay: seededRandom(i * 7 + 103) * 4,
        duration: 0.08 + seededRandom(i * 7 + 104) * 0.06,
        interval: 1.5 + seededRandom(i * 7 + 105) * 3,
      });
    }
    return positions;
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden">
      {flashes.map((f, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: `${f.x}%`, top: `${f.y}%` }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{
            duration: f.duration,
            delay: f.delay,
            repeat: Infinity,
            repeatDelay: f.interval,
            ease: "easeOut",
          }}
        >
          {/* Bright core */}
          <div
            className="rounded-full bg-white"
            style={{
              width: f.size * 0.3,
              height: f.size * 0.3,
              boxShadow: `
                0 0 ${f.size * 0.5}px ${f.size * 0.3}px rgba(255,255,255,0.9),
                0 0 ${f.size}px ${f.size * 0.6}px rgba(255,255,255,0.5),
                0 0 ${f.size * 2}px ${f.size}px rgba(255,255,255,0.2),
                0 0 ${f.size * 3}px ${f.size * 1.5}px rgba(255,255,255,0.05)
              `,
            }}
          />
        </motion.div>
      ))}

      {/* Full-section white flash bursts — big paparazzi moments */}
      <motion.div
        className="absolute inset-0 bg-white"
        animate={{ opacity: [0, 0.12, 0, 0, 0, 0.08, 0, 0, 0, 0, 0.15, 0, 0, 0, 0.06, 0, 0, 0, 0, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute inset-0 bg-white"
        animate={{ opacity: [0, 0, 0, 0.1, 0, 0, 0, 0, 0.13, 0, 0, 0, 0, 0, 0, 0.07, 0, 0, 0, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />

      {/* Detailed DSLR camera photographers along edges */}
      {[
        { x: "1%", y: "8%", rot: 15, size: 80, flip: false },
        { x: "88%", y: "5%", rot: -12, size: 90, flip: true },
        { x: "0%", y: "38%", rot: 8, size: 75, flip: false },
        { x: "90%", y: "32%", rot: -6, size: 85, flip: true },
        { x: "2%", y: "62%", rot: -5, size: 70, flip: false },
        { x: "89%", y: "58%", rot: 10, size: 80, flip: true },
        { x: "4%", y: "82%", rot: 18, size: 65, flip: false },
        { x: "87%", y: "80%", rot: -15, size: 75, flip: true },
        { x: "15%", y: "3%", rot: 5, size: 60, flip: false },
        { x: "78%", y: "2%", rot: -3, size: 65, flip: true },
      ].map((cam, i) => (
        <div
          key={`cam-${i}`}
          className="absolute opacity-25"
          style={{
            left: cam.x, top: cam.y,
            transform: `rotate(${cam.rot}deg) ${cam.flip ? "scaleX(-1)" : ""}`,
          }}
        >
          {/* Detailed DSLR camera with lens, grip, flash */}
          <svg width={cam.size} height={cam.size * 0.7} viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Camera body */}
            <rect x="20" y="20" width="80" height="50" rx="4" fill="#2a2a2a" stroke="#444" strokeWidth="1.5" />
            {/* Top plate / pentaprism */}
            <path d="M35 20 L45 8 L75 8 L85 20" fill="#333" stroke="#444" strokeWidth="1" />
            {/* Built-in flash */}
            <rect x="50" y="5" width="20" height="4" rx="1" fill="#555" />
            {/* Lens barrel */}
            <circle cx="60" cy="45" r="22" fill="#1a1a1a" stroke="#555" strokeWidth="2" />
            <circle cx="60" cy="45" r="17" fill="#111" stroke="#444" strokeWidth="1.5" />
            <circle cx="60" cy="45" r="12" fill="#0a0a0a" stroke="#333" strokeWidth="1" />
            {/* Lens glass — reflective */}
            <circle cx="60" cy="45" r="8" fill="#0d1117" />
            <ellipse cx="57" cy="42" rx="3" ry="2" fill="rgba(255,255,255,0.08)" />
            {/* Lens ring */}
            <circle cx="60" cy="45" r="20" fill="none" stroke="#3a3a3a" strokeWidth="0.5" strokeDasharray="2 2" />
            {/* Grip */}
            <rect x="15" y="22" width="8" height="46" rx="3" fill="#222" stroke="#3a3a3a" strokeWidth="1" />
            {/* Grip texture */}
            <line x1="17" y1="28" x2="21" y2="28" stroke="#333" strokeWidth="0.5" />
            <line x1="17" y1="32" x2="21" y2="32" stroke="#333" strokeWidth="0.5" />
            <line x1="17" y1="36" x2="21" y2="36" stroke="#333" strokeWidth="0.5" />
            <line x1="17" y1="40" x2="21" y2="40" stroke="#333" strokeWidth="0.5" />
            <line x1="17" y1="44" x2="21" y2="44" stroke="#333" strokeWidth="0.5" />
            {/* Shutter button */}
            <circle cx="40" cy="18" r="3" fill="#444" stroke="#555" strokeWidth="0.5" />
            {/* Mode dial */}
            <circle cx="80" cy="16" r="5" fill="#333" stroke="#444" strokeWidth="0.5" />
            <line x1="80" y1="12" x2="80" y2="14" stroke="#666" strokeWidth="0.5" />
            {/* Hot shoe */}
            <rect x="52" y="4" width="16" height="2" fill="#444" />
            {/* Viewfinder */}
            <rect x="55" y="10" width="10" height="6" rx="1" fill="#1a1a1a" stroke="#444" strokeWidth="0.5" />
            {/* Strap lug */}
            <circle cx="100" cy="28" r="2" fill="none" stroke="#555" strokeWidth="1" />
            <circle cx="20" cy="28" r="2" fill="none" stroke="#555" strokeWidth="1" />
          </svg>
        </div>
      ))}
    </div>
  );
}

/* ── Component ───────────────────────────────────────── */

interface StudioLotHomeProps {
  trailers: Trailer[];
  articles: NewsArticle[];
  films: Film[];
}

export default function StudioLotHome({ trailers, articles, films }: StudioLotHomeProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = sectionRefs.current.indexOf(entry.target as HTMLElement);
            if (idx !== -1) setActiveIndex(idx);
          }
        });
      },
      { threshold: 0.5 }
    );
    sectionRefs.current.forEach((el) => { if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  function handleNavigate(index: number) {
    sectionRefs.current[index]?.scrollIntoView({ behavior: "smooth" });
  }

  const featuredTrailer = trailers[0] ?? null;
  const otherTrailers = trailers.slice(1, 4);

  const cardRotations = useMemo(() => articles.map((_, i) => ((i * 7 + 3) % 13) - 6), [articles]);

  const [spotlightPos, setSpotlightPos] = useState({ x: 50, y: 50 });
  const handlePosterMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlightPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  }, []);

  const dragX = useMotionValue(0);
  const posterContainerRef = useRef<HTMLDivElement>(null);
  const [dragConstraint, setDragConstraint] = useState(0);

  useEffect(() => {
    function measure() {
      const el = posterContainerRef.current;
      if (!el) return;
      setDragConstraint(Math.min(0, -(el.scrollWidth - (el.parentElement?.clientWidth ?? window.innerWidth))));
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [films]);

  // Scroll-driven: curtain open progress + vault wheel rotation
  const [curtainProgress, setCurtainProgress] = useState(0); // 0 = closed, 1 = fully open
  const [vaultRotation, setVaultRotation] = useState(0);
  useEffect(() => {
    function onScroll() {
      // Curtain progress — based on how far into zone 2
      const screeningSection = sectionRefs.current[1];
      if (screeningSection) {
        const rect = screeningSection.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / window.innerHeight));
        setCurtainProgress(progress);
      }

      // Vault wheel
      const vaultSection = sectionRefs.current[4];
      if (vaultSection) {
        const rect = vaultSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          setVaultRotation((window.innerHeight - rect.top) * 0.15);
        }
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="relative">
      <SectionNav sections={SECTIONS} activeIndex={activeIndex} onNavigate={handleNavigate} />

      {/* ═══════════════════════════════════════════════════ */}
      {/* ZONE 1 — The Gate (Hero)                          */}
      {/* ═══════════════════════════════════════════════════ */}
      <section
        ref={(el) => { sectionRefs.current[0] = el; }}
        id="gate"
        className="snap-section relative flex flex-col items-center justify-center overflow-hidden"
        style={{ background: "var(--background)" }}
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-[600px] h-[600px] rounded-full opacity-20 blur-3xl"
            style={{ background: "radial-gradient(circle, var(--primary) 0%, transparent 70%)", top: "-10%", left: "50%", transform: "translateX(-50%)", animation: "pulse 6s ease-in-out infinite" }} />
          <div className="absolute w-[400px] h-[400px] rounded-full opacity-10 blur-3xl"
            style={{ background: "radial-gradient(circle, var(--neon-blue) 0%, transparent 70%)", bottom: "10%", right: "10%", animation: "pulse 8s ease-in-out infinite reverse" }} />
        </div>
        <DustParticles count={12} />

        <div className="relative z-10 text-center px-4">
          <AnimatedHeading text="RHYTHM BOYZ" as="h1" preset="slide-up"
            className="font-display text-[12vw] leading-none text-foreground" />
          <p className="font-serif tracking-[0.5em] text-muted text-lg md:text-2xl mt-4 uppercase">Entertainment</p>
          <button onClick={() => sectionRefs.current[1]?.scrollIntoView({ behavior: "smooth" })} className="mt-16 group cursor-pointer">
            <p className="text-muted text-sm tracking-widest uppercase mb-3 group-hover:text-primary transition-colors">Enter the Lot</p>
            <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}>
              <svg className="w-8 h-8 text-primary mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </motion.div>
          </button>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════ */}
      {/* ZONE 2 — Screening Room (Trailers)                */}
      {/* ═══════════════════════════════════════════════════ */}
      <section
        ref={(el) => { sectionRefs.current[1] = el; }}
        id="screening"
        className="snap-section relative overflow-hidden"
        style={{ background: "#08080c" }}
      >
        {/* Red velvet curtains — open with scroll */}
        <div className="absolute left-0 top-0 bottom-0 z-30 transition-none"
          style={{
            width: `${Math.max(5, 50 - curtainProgress * 47)}%`,
            background: "linear-gradient(90deg, #3d0a0a 0%, #2a0707 60%, #1a0404 85%, transparent 100%)",
          }}>
          {/* Curtain folds */}
          <div className="absolute inset-0 opacity-40"
            style={{ background: "repeating-linear-gradient(90deg, transparent 0px, rgba(80,15,15,0.4) 3px, transparent 6px, transparent 15px)" }} />
          {/* Gold trim */}
          <div className="absolute right-0 top-0 bottom-0 w-1" style={{ background: "linear-gradient(180deg, #8B6914, #D4A843, #8B6914)" }} />
        </div>
        <div className="absolute right-0 top-0 bottom-0 z-30 transition-none"
          style={{
            width: `${Math.max(5, 50 - curtainProgress * 47)}%`,
            background: "linear-gradient(-90deg, #3d0a0a 0%, #2a0707 60%, #1a0404 85%, transparent 100%)",
          }}>
          <div className="absolute inset-0 opacity-40"
            style={{ background: "repeating-linear-gradient(90deg, transparent 0px, rgba(80,15,15,0.4) 3px, transparent 6px, transparent 15px)" }} />
          <div className="absolute left-0 top-0 bottom-0 w-1" style={{ background: "linear-gradient(180deg, #8B6914, #D4A843, #8B6914)" }} />
        </div>
        {/* Curtain rod */}
        <div className="absolute top-0 left-0 right-0 h-3 z-40"
          style={{ background: "linear-gradient(180deg, #8B6914 0%, #D4A843 50%, #8B6914 100%)", boxShadow: "0 2px 8px rgba(0,0,0,0.5)" }} />

        {/* Projector beam from top */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-full pointer-events-none z-0"
          style={{ background: "linear-gradient(180deg, rgba(255,255,200,0.06) 0%, transparent 60%)", width: "40%", clipPath: "polygon(48% 0%, 52% 0%, 70% 100%, 30% 100%)" }} />

        {/* Theater seats silhouette at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-20 z-10 pointer-events-none">
          <div className="flex justify-center gap-1 items-end h-full px-8">
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={i} className="rounded-t-full bg-[#0c0c10] border-t border-x border-[#1a1a22]"
                style={{ width: `${4 + seededRandom(i + 200) * 0.8}%`, height: `${45 + Math.sin(i * 0.5) * 15}%`, opacity: 0.9 }} />
            ))}
          </div>
        </div>

        <div className="relative z-20 py-20">
          {/* Marquee heading */}
          <div className="overflow-hidden mb-12">
            <div className="marquee flex whitespace-nowrap">
              {Array.from({ length: 8 }).map((_, i) => (
                <span key={i} className="font-display text-[8vw] text-foreground/10 mx-8">NOW SCREENING</span>
              ))}
            </div>
          </div>

          <div className="max-w-5xl mx-auto px-8 md:px-16">
            {/* Featured trailer — big screen */}
            {featuredTrailer ? (
              <motion.div className="mb-12" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                <div className="relative mx-auto rounded-xl overflow-hidden"
                  style={{ border: "6px solid #1a1a22", boxShadow: "0 0 80px rgba(233,69,96,0.12), 0 0 200px rgba(233,69,96,0.05), inset 0 0 60px rgba(0,0,0,0.5)" }}>
                  {/* Screen glow */}
                  <div className="absolute -inset-2 rounded-2xl opacity-30 blur-xl pointer-events-none"
                    style={{ background: "radial-gradient(ellipse, rgba(233,69,96,0.15), transparent 70%)" }} />
                  <div className="aspect-video relative z-10">
                    <iframe src={getEmbedUrl(featuredTrailer.video_url)} className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen title={featuredTrailer.title} />
                  </div>
                </div>
                <p className="text-center mt-4 text-muted text-sm">
                  {featuredTrailer.title}
                  {featuredTrailer.movie_name && <span className="text-primary ml-2">| {featuredTrailer.movie_name}</span>}
                </p>
              </motion.div>
            ) : (
              <p className="text-center text-muted text-2xl font-display tracking-widest mb-12">COMING SOON</p>
            )}

            {/* Smaller screens on the wall */}
            {otherTrailers.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {otherTrailers.map((trailer, i) => (
                  <motion.div key={trailer.id}
                    initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }} transition={{ delay: i * 0.15, duration: 0.5 }}
                    whileHover={{ scale: 1.06, boxShadow: "0 0 30px rgba(233,69,96,0.2)" }}
                    className="rounded-lg overflow-hidden"
                    style={{ border: "3px solid #1a1a22" }}>
                    <Link href={`/trailers/${trailer.id}`} className="group block">
                      <div className="aspect-video bg-[#0c0c10] relative overflow-hidden">
                        {trailer.thumbnail_url ? (
                          <img src={trailer.thumbnail_url} alt={trailer.title} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full bg-[#0c0c10]" />
                        )}
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/10 transition-colors">
                          <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 2, repeat: Infinity }}
                            className="w-12 h-12 rounded-full bg-primary/90 flex items-center justify-center">
                            <svg className="w-5 h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </motion.div>
                        </div>
                      </div>
                      <div className="p-3 bg-[#0c0c10]">
                        <h3 className="text-sm font-medium truncate group-hover:text-primary transition-colors">{trailer.title}</h3>
                        {trailer.movie_name && <p className="text-xs text-muted mt-0.5">{trailer.movie_name}</p>}
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════ */}
      {/* ZONE 3 — Poster Alley (Films)                     */}
      {/* ═══════════════════════════════════════════════════ */}
      <section
        ref={(el) => { sectionRefs.current[2] = el; }}
        id="posters"
        className="snap-section relative overflow-hidden flex items-center"
        onMouseMove={handlePosterMouseMove}
        style={{
          background: `radial-gradient(circle at ${spotlightPos.x}% ${spotlightPos.y}%, rgba(233,69,96,0.1) 0%, rgba(233,69,96,0.02) 25%, transparent 50%), var(--background)`,
          minHeight: "100vh",
        }}
      >
        {/* Light shafts */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-[20%] w-px h-full opacity-[0.03]"
            style={{ background: "linear-gradient(180deg, transparent, rgba(255,255,200,0.3) 30%, rgba(255,255,200,0.1) 60%, transparent)", transform: "rotate(5deg) scaleY(1.2)" }} />
          <div className="absolute top-0 left-[60%] w-px h-full opacity-[0.04]"
            style={{ background: "linear-gradient(180deg, transparent 10%, rgba(255,255,200,0.3) 40%, rgba(255,255,200,0.1) 70%, transparent)", transform: "rotate(-3deg) scaleY(1.2)" }} />
          <div className="absolute top-0 left-[80%] w-px h-full opacity-[0.02]"
            style={{ background: "linear-gradient(180deg, transparent, rgba(255,255,200,0.2) 50%, transparent)", transform: "rotate(2deg)" }} />
        </div>

        <DustParticles count={25} />

        {/* Rotated side title */}
        <div className="hidden lg:block absolute left-8 top-1/2 -translate-y-1/2 origin-center"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}>
          <span className="font-display text-[8vw] text-foreground/5 leading-none select-none">THE WALL</span>
        </div>

        {/* Floor — scattered film frames */}
        <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none">
          <div className="absolute bottom-4 left-[10%] w-8 h-6 border border-primary/10 rotate-12 rounded-sm" />
          <div className="absolute bottom-8 left-[30%] w-6 h-4 border border-primary/8 -rotate-6 rounded-sm" />
          <div className="absolute bottom-3 left-[55%] w-10 h-7 border border-primary/10 rotate-3 rounded-sm" />
          <div className="absolute bottom-6 left-[75%] w-7 h-5 border border-primary/8 -rotate-15 rounded-sm" />
          <div className="absolute bottom-2 left-[90%] w-5 h-4 border border-primary/10 rotate-20 rounded-sm" />
        </div>

        <div className="w-full pl-4 lg:pl-32 py-20 overflow-hidden">
          {films.length > 0 ? (
            <>
              <motion.p className="text-muted text-xs tracking-[0.3em] uppercase mb-6 pl-2"
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                DRAG TO EXPLORE &rarr;
              </motion.p>
              <motion.div
                ref={posterContainerRef}
                drag="x"
                dragConstraints={{ left: dragConstraint, right: 0 }}
                dragElastic={0.1}
                dragMomentum={true}
                style={{ x: dragX, touchAction: "pan-y" }}
                className="flex gap-6 cursor-grab active:cursor-grabbing pr-8"
                onDragStart={() => { document.body.style.overflowY = "hidden"; }}
                onDragEnd={() => { document.body.style.overflowY = ""; }}
              >
                {films.map((film) => (
                  <div key={film.id} className="shrink-0 w-[220px] md:w-[260px]">
                    <PosterCard id={film.id} title={film.title} year={film.year} genre={film.genre ?? ""} posterUrl={film.poster_url ?? undefined} />
                  </div>
                ))}
              </motion.div>
            </>
          ) : (
            <p className="text-center text-muted w-full font-display text-2xl tracking-widest">FILMS COMING SOON</p>
          )}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════ */}
      {/* ZONE 4 — Media War Room (News)                    */}
      {/* ═══════════════════════════════════════════════════ */}
      <section
        ref={(el) => { sectionRefs.current[3] = el; }}
        id="press"
        className="snap-section relative overflow-hidden"
        style={{ background: "#06060a" }}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1 to 1
          const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
          e.currentTarget.style.setProperty("--parallax-x", `${x}`);
          e.currentTarget.style.setProperty("--parallax-y", `${y}`);
        }}
      >
        {/* ── BACKGROUND: Broadcast control room ────────── */}

        {/* Server rack silhouettes — left wall */}
        <div className="absolute left-0 top-0 bottom-0 w-[12%] pointer-events-none opacity-[0.07]">
          {/* Rack units */}
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={`rack-l-${i}`} className="border border-white/20 mx-2 mb-1"
              style={{ height: `${10 + seededRandom(i + 300) * 5}%` }}>
              {/* LEDs */}
              <div className="flex gap-1 p-1.5">
                <motion.div className="w-1 h-1 rounded-full bg-green-400"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1 + seededRandom(i + 310) * 2, repeat: Infinity, delay: seededRandom(i + 320) * 3 }} />
                <motion.div className="w-1 h-1 rounded-full bg-blue-400"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 0.8 + seededRandom(i + 330) * 1.5, repeat: Infinity, delay: seededRandom(i + 340) * 2 }} />
                <div className="w-1 h-1 rounded-full bg-red-400/30" />
              </div>
              {/* Horizontal lines like ventilation */}
              <div className="mx-1.5 space-y-0.5 mt-1">
                <div className="h-px bg-white/10" />
                <div className="h-px bg-white/10" />
                <div className="h-px bg-white/10" />
              </div>
            </div>
          ))}
        </div>

        {/* Server rack silhouettes — right wall */}
        <div className="absolute right-0 top-0 bottom-0 w-[12%] pointer-events-none opacity-[0.07]">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={`rack-r-${i}`} className="border border-white/20 mx-2 mb-1"
              style={{ height: `${10 + seededRandom(i + 400) * 5}%` }}>
              <div className="flex gap-1 p-1.5 justify-end">
                <motion.div className="w-1 h-1 rounded-full bg-green-400"
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 1.2 + seededRandom(i + 410) * 2, repeat: Infinity, delay: seededRandom(i + 420) * 2 }} />
                <motion.div className="w-1 h-1 rounded-full bg-yellow-400"
                  animate={{ opacity: [0.3, 0.8, 0.3] }}
                  transition={{ duration: 2 + seededRandom(i + 430) * 1, repeat: Infinity, delay: seededRandom(i + 440) }} />
              </div>
              <div className="mx-1.5 space-y-0.5 mt-1">
                <div className="h-px bg-white/10" />
                <div className="h-px bg-white/10" />
              </div>
            </div>
          ))}
        </div>

        {/* Audio waveform — bottom background */}
        <div className="absolute bottom-12 left-0 right-0 h-20 pointer-events-none opacity-[0.05] flex items-end justify-center gap-[2px]">
          {Array.from({ length: 80 }).map((_, i) => (
            <motion.div key={`wave-${i}`} className="w-1 bg-primary rounded-full"
              animate={{ height: [seededRandom(i + 600) * 40 + 5, seededRandom(i + 601) * 60 + 10, seededRandom(i + 602) * 30 + 5] }}
              transition={{ duration: 1.5 + seededRandom(i + 603) * 2, repeat: Infinity, ease: "easeInOut", delay: seededRandom(i + 604) * 2 }}
              style={{ minHeight: 3 }} />
          ))}
        </div>

        {/* Signal meters — top corners */}
        <div className="absolute top-16 left-4 pointer-events-none opacity-[0.06]">
          <div className="flex items-end gap-[2px]">
            {Array.from({ length: 6 }).map((_, i) => (
              <motion.div key={`meter-l-${i}`}
                className={`w-1.5 rounded-t-sm ${i < 2 ? "bg-green-400" : i < 4 ? "bg-yellow-400" : "bg-red-400"}`}
                animate={{ height: [4 + i * 3, 8 + i * 4, 4 + i * 3] }}
                transition={{ duration: 1 + seededRandom(i + 700) * 1.5, repeat: Infinity, delay: seededRandom(i + 710) * 0.5 }} />
            ))}
          </div>
          <div className="font-mono text-[6px] text-white/30 mt-1">VU-L</div>
        </div>
        <div className="absolute top-16 right-4 pointer-events-none opacity-[0.06]">
          <div className="flex items-end gap-[2px]">
            {Array.from({ length: 6 }).map((_, i) => (
              <motion.div key={`meter-r-${i}`}
                className={`w-1.5 rounded-t-sm ${i < 2 ? "bg-green-400" : i < 4 ? "bg-yellow-400" : "bg-red-400"}`}
                animate={{ height: [5 + i * 3, 10 + i * 3, 5 + i * 3] }}
                transition={{ duration: 1.2 + seededRandom(i + 720) * 1.5, repeat: Infinity, delay: seededRandom(i + 730) * 0.8 }} />
            ))}
          </div>
          <div className="font-mono text-[6px] text-white/30 mt-1 text-right">VU-R</div>
        </div>

        {/* Horizontal cable runs across ceiling */}
        <div className="absolute top-12 left-0 right-0 pointer-events-none opacity-[0.04]">
          <div className="h-px bg-white/30" />
          <div className="h-px bg-white/20 mt-2" />
          <div className="h-px bg-white/10 mt-3" />
        </div>

        {/* CRT scan lines across entire section */}
        <div className="absolute inset-0 pointer-events-none z-30 opacity-[0.03]"
          style={{ background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)" }} />

        {/* Parallax background layers */}
        {/* Layer 1 — deep: slow-moving grid */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.04] transition-transform duration-700 ease-out"
          style={{
            transform: "translate(calc(var(--parallax-x, 0) * -30px), calc(var(--parallax-y, 0) * -30px))",
            backgroundImage: "linear-gradient(rgba(0,150,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,150,255,0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }} />

        {/* Layer 2 — mid: floating monitor outlines */}
        <div className="absolute inset-0 pointer-events-none transition-transform duration-500 ease-out"
          style={{ transform: "translate(calc(var(--parallax-x, 0) * -15px), calc(var(--parallax-y, 0) * -15px))" }}>
          {[
            { x: "8%", y: "15%", w: 80, h: 50 },
            { x: "85%", y: "20%", w: 60, h: 38 },
            { x: "5%", y: "70%", w: 70, h: 44 },
            { x: "90%", y: "65%", w: 55, h: 35 },
            { x: "45%", y: "85%", w: 90, h: 56 },
            { x: "70%", y: "10%", w: 50, h: 32 },
            { x: "25%", y: "5%", w: 65, h: 40 },
          ].map((m, i) => (
            <div key={`ghost-${i}`} className="absolute rounded-sm border border-white/[0.03]"
              style={{ left: m.x, top: m.y, width: m.w, height: m.h }} />
          ))}
        </div>

        {/* Layer 3 — near: ambient glow orbs that shift with mouse */}
        <div className="absolute inset-0 pointer-events-none transition-transform duration-300 ease-out"
          style={{
            transform: "translate(calc(var(--parallax-x, 0) * -8px), calc(var(--parallax-y, 0) * -8px))",
            background: "radial-gradient(ellipse at 50% 40%, rgba(0,150,255,0.04), transparent 60%), radial-gradient(ellipse at 30% 60%, rgba(233,69,96,0.03), transparent 50%), radial-gradient(ellipse at 70% 30%, rgba(0,212,255,0.03), transparent 50%)",
          }} />

        {/* Layer 4 — closest: data streams / binary rain columns */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden transition-transform duration-200 ease-out"
          style={{ transform: "translate(calc(var(--parallax-x, 0) * 5px), calc(var(--parallax-y, 0) * 5px))" }}>
          {[12, 28, 44, 62, 78, 88].map((left, i) => (
            <motion.div key={`stream-${i}`} className="absolute font-mono text-[8px] text-primary/[0.06] leading-3 select-none"
              style={{ left: `${left}%`, top: 0 }}
              animate={{ y: ["-100%", "100%"] }}
              transition={{ duration: 15 + i * 3, repeat: Infinity, ease: "linear", delay: i * 2 }}>
              {Array.from({ length: 40 }).map((_, j) => (
                <div key={j}>{seededRandom(i * 40 + j + 500) > 0.5 ? "1" : "0"}</div>
              ))}
            </motion.div>
          ))}
        </div>

        {/* Top bar — broadcast control header */}
        <div className="relative z-20 flex items-center justify-between px-6 py-3 border-b border-[#1a1a2a]" style={{ background: "rgba(10,10,18,0.9)" }}>
          <div className="flex items-center gap-3">
            {/* LIVE indicator */}
            <motion.div className="flex items-center gap-1.5"
              animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>
              <div className="w-2.5 h-2.5 rounded-full bg-red-500" style={{ boxShadow: "0 0 8px rgba(255,0,0,0.6)" }} />
              <span className="font-mono text-xs text-red-400 font-bold tracking-wider">LIVE</span>
            </motion.div>
            <div className="w-px h-4 bg-[#2a2a3e]" />
            <span className="font-mono text-xs text-muted">RBZ BROADCAST NETWORK</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-muted">CH-04</span>
            <div className="w-px h-4 bg-[#2a2a3e]" />
            {/* REC indicator */}
            <motion.div className="flex items-center gap-1.5"
              animate={{ opacity: [1, 0, 1] }} transition={{ duration: 2, repeat: Infinity }}>
              <div className="w-2 h-2 rounded-full bg-red-600" />
              <span className="font-mono text-[10px] text-red-500 font-bold">REC</span>
            </motion.div>
          </div>
        </div>

        {/* "BREAKING NEWS" flash banner */}
        <motion.div className="relative z-20 overflow-hidden"
          style={{ background: "linear-gradient(90deg, #8b0000, #cc0000, #8b0000)" }}
          animate={{ opacity: [1, 0.7, 1] }} transition={{ duration: 0.8, repeat: Infinity }}>
          <div className="flex items-center py-1.5">
            <span className="font-display text-white text-sm tracking-[0.3em] px-4 shrink-0">BREAKING</span>
            <div className="overflow-hidden flex-1">
              <motion.div className="flex whitespace-nowrap"
                animate={{ x: ["0%", "-50%"] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}>
                {articles.map((a, i) => (
                  <span key={`ticker1-${i}`} className="font-mono text-xs text-white/90 mx-8">{a.title} &bull;</span>
                ))}
                {articles.map((a, i) => (
                  <span key={`ticker2-${i}`} className="font-mono text-xs text-white/90 mx-8">{a.title} &bull;</span>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Monitor Wall */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-12">
          {articles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-3">
              {articles.map((article, i) => {
                const isMain = i === 0;
                return (
                  <motion.div
                    key={article.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.12, duration: 0.4 }}
                    className={isMain ? "md:col-span-2 md:row-span-2" : ""}
                  >
                    <Link href={`/news/${article.slug}`} className="group block relative">
                      {/* Monitor frame */}
                      <div className="relative rounded-sm overflow-hidden"
                        style={{
                          border: "3px solid #1a1a2a",
                          boxShadow: `0 0 20px rgba(${isMain ? "0,150,255" : "233,69,96"},0.1), inset 0 0 30px rgba(0,0,0,0.5)`,
                          background: "#0a0a10",
                        }}>

                        {/* Screen content */}
                        <div className={`relative overflow-hidden ${isMain ? "aspect-video" : "aspect-video"}`}>
                          {article.cover_image_url ? (
                            <img src={article.cover_image_url} alt={article.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          ) : (
                            <div className="w-full h-full bg-[#0a0a12] flex items-center justify-center">
                              <span className="font-mono text-muted/30 text-xs">NO SIGNAL</span>
                            </div>
                          )}

                          {/* CRT overlay on each monitor */}
                          <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
                            style={{ background: "repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(255,255,255,0.08) 1px, rgba(255,255,255,0.08) 2px)" }} />

                          {/* Color aberration edge */}
                          <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            style={{ boxShadow: "inset 2px 0 8px rgba(255,0,0,0.1), inset -2px 0 8px rgba(0,100,255,0.1)" }} />

                          {/* Bottom info bar */}
                          <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4"
                            style={{ background: "linear-gradient(transparent, rgba(0,0,0,0.9) 40%)" }}>
                            {/* Channel tag */}
                            <div className="flex items-center gap-2 mb-2">
                              <div className="px-1.5 py-0.5 bg-primary/90 rounded-sm">
                                <span className="font-mono text-[9px] text-white font-bold">RBZ {String(i + 1).padStart(2, "0")}</span>
                              </div>
                              {i === 0 && (
                                <motion.div className="px-1.5 py-0.5 bg-red-600 rounded-sm"
                                  animate={{ opacity: [1, 0.4, 1] }} transition={{ duration: 1, repeat: Infinity }}>
                                  <span className="font-mono text-[9px] text-white font-bold">LIVE</span>
                                </motion.div>
                              )}
                              <span className="font-mono text-[9px] text-white/40">
                                {new Date(article.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric" }).toUpperCase()}
                              </span>
                            </div>
                            <h3 className={`font-semibold text-white leading-tight group-hover:text-primary transition-colors ${isMain ? "text-base md:text-xl line-clamp-2" : "text-xs md:text-sm line-clamp-2"}`}>
                              {article.title}
                            </h3>
                          </div>

                          {/* Timestamp overlay — top right */}
                          <div className="absolute top-2 right-2">
                            <span className="font-mono text-[9px] text-white/30 bg-black/50 px-1.5 py-0.5 rounded-sm">
                              {new Date(article.created_at).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
                            </span>
                          </div>

                          {/* Corner brackets — like a viewfinder */}
                          <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-white/20 pointer-events-none" />
                          <div className="absolute top-2 right-8 w-4 h-4 border-r-2 border-t-2 border-white/20 pointer-events-none" />
                          <div className="absolute bottom-14 left-2 w-4 h-4 border-l-2 border-b-2 border-white/20 pointer-events-none" />
                        </div>
                      </div>

                      {/* Monitor stand / label */}
                      <div className="flex items-center justify-between mt-1 px-1">
                        <span className="font-mono text-[8px] text-muted/30 tracking-wider">MON-{String(i + 1).padStart(3, "0")}</span>
                        <div className="flex gap-1">
                          <div className="w-1 h-1 rounded-full bg-green-500/40" />
                          <div className="w-1 h-1 rounded-full bg-muted/20" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20">
              <motion.div animate={{ opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 2, repeat: Infinity }}>
                <p className="font-mono text-muted/40 text-sm tracking-widest">NO SIGNAL</p>
              </motion.div>
              <div className="mt-4 w-32 h-px bg-muted/10 mx-auto" />
              <p className="font-display text-2xl text-foreground/20 mt-4 tracking-widest">STANDBY</p>
            </div>
          )}
        </div>

        {/* Bottom news ticker */}
        <div className="relative z-20 border-t border-[#1a1a2a]" style={{ background: "rgba(10,10,18,0.95)" }}>
          <div className="flex items-center">
            <div className="shrink-0 px-4 py-2 bg-primary/90">
              <span className="font-display text-xs text-white tracking-widest">LATEST</span>
            </div>
            <div className="overflow-hidden flex-1 py-2">
              <motion.div className="flex whitespace-nowrap"
                animate={{ x: ["0%", "-50%"] }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }}>
                {articles.map((a, i) => (
                  <span key={`bottom1-${i}`} className="font-mono text-[11px] text-muted mx-6">{a.title} &mdash; {new Date(a.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                ))}
                {articles.map((a, i) => (
                  <span key={`bottom2-${i}`} className="font-mono text-[11px] text-muted mx-6">{a.title} &mdash; {new Date(a.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                ))}
              </motion.div>
            </div>
          </div>
        </div>

        {/* TV static flicker */}
        <motion.div className="absolute inset-0 pointer-events-none z-40 opacity-0"
          animate={{ opacity: [0, 0, 0, 0.03, 0, 0, 0, 0, 0, 0.02, 0, 0, 0, 0, 0, 0, 0.04, 0, 0, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          style={{ background: "repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(255,255,255,0.5) 1px, rgba(255,255,255,0.5) 2px)" }} />
      </section>

      {/* ═══════════════════════════════════════════════════ */}
      {/* ZONE 5 — The Vault (Exclusive + CTA)              */}
      {/* ═══════════════════════════════════════════════════ */}
      <section
        ref={(el) => { sectionRefs.current[4] = el; }}
        id="vault"
        className="snap-section relative flex flex-col items-center justify-center overflow-hidden"
        style={{ background: "var(--background)" }}
      >
        {/* Rotating laser scan lines */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div className="absolute top-1/2 left-1/2 w-[150%] h-px origin-left"
            style={{ background: "linear-gradient(90deg, rgba(233,69,96,0.15), transparent 60%)" }}
            animate={{ rotate: 360 }} transition={{ duration: 12, repeat: Infinity, ease: "linear" }} />
          <motion.div className="absolute top-1/2 left-1/2 w-[150%] h-px origin-left"
            style={{ background: "linear-gradient(90deg, rgba(0,212,255,0.1), transparent 50%)" }}
            animate={{ rotate: -360 }} transition={{ duration: 18, repeat: Infinity, ease: "linear" }} />
        </div>

        {/* Flickering "ACCESS RESTRICTED" terminal text */}
        <motion.div className="absolute top-8 left-1/2 -translate-x-1/2"
          animate={{ opacity: [0.3, 0.6, 0.3, 0.8, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}>
          <p className="font-mono text-xs text-primary/40 tracking-[0.5em]">ACCESS RESTRICTED</p>
        </motion.div>

        {/* Steam/fog at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
          style={{ background: "linear-gradient(180deg, transparent, rgba(233,69,96,0.02) 50%, rgba(10,10,15,0.8))" }} />

        {/* Vault door with rivets */}
        <motion.div initial={{ scale: 0.8, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }} transition={{ duration: 0.8, ease: "easeOut" }} className="relative mb-12">
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full flex items-center justify-center relative"
            style={{ border: "4px solid var(--border)", boxShadow: "0 0 80px rgba(233,69,96,0.1), inset 0 0 80px rgba(233,69,96,0.05)" }}>

            {/* Rivets around the edge */}
            {Array.from({ length: 12 }).map((_, i) => {
              const a = (i / 12) * Math.PI * 2;
              const r = 92;
              return (
                <div key={i} className="absolute w-2.5 h-2.5 rounded-full bg-border"
                  style={{ left: `calc(50% + ${Math.cos(a) * r}px - 5px)`, top: `calc(50% + ${Math.sin(a) * r}px - 5px)`,
                    boxShadow: "inset 0 1px 2px rgba(255,255,255,0.1), 0 1px 2px rgba(0,0,0,0.3)" }} />
              );
            })}

            {/* Handle wheel — rotates on scroll */}
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full flex items-center justify-center"
              style={{ border: "3px solid var(--border)", transform: `rotate(${vaultRotation}deg)`, transition: "transform 0.1s linear" }}>
              <div className="relative w-full h-full">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="absolute top-1/2 left-1/2 w-3/4 h-0.5 bg-border"
                    style={{ transform: `translate(-50%, -50%) rotate(${i * 60}deg)` }} />
                ))}
                <div className="absolute top-1/2 left-1/2 w-5 h-5 rounded-full bg-primary"
                  style={{ transform: "translate(-50%, -50%)", boxShadow: "0 0 15px rgba(233,69,96,0.5)" }} />
              </div>
            </div>
          </div>

          {/* Metallic texture lines across the door */}
          <div className="absolute inset-0 rounded-full overflow-hidden opacity-5 pointer-events-none"
            style={{ background: "repeating-linear-gradient(0deg, transparent, transparent 4px, rgba(255,255,255,0.1) 4px, rgba(255,255,255,0.1) 5px)" }} />
        </motion.div>

        {/* Text */}
        <motion.h2 className="font-display text-5xl md:text-7xl neon-text text-foreground text-center mb-4"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          UNLOCK THE VAULT
        </motion.h2>
        <motion.p className="text-muted text-center max-w-md mb-10 px-4"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
          Sign in for exclusive behind-the-scenes content, interviews, and more
        </motion.p>

        {/* Buttons */}
        <motion.div className="flex gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
          <Link href="/auth/signup"
            className="px-8 py-3.5 bg-primary text-white rounded-lg font-medium hover:bg-primary-hover transition-all hover:shadow-[0_0_20px_rgba(233,69,96,0.3)] text-lg">
            Sign Up
          </Link>
          <Link href="/auth/login"
            className="px-8 py-3.5 border border-border text-foreground rounded-lg font-medium hover:border-primary hover:text-primary transition-colors text-lg">
            Log In
          </Link>
        </motion.div>

        {/* Social links — neon style */}
        <motion.div className="flex gap-8"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }}>
          <a href="https://www.youtube.com/@RhythmBoyz" target="_blank" rel="noopener noreferrer"
            className="group text-muted hover:text-red-400 transition-all duration-300" aria-label="YouTube">
            <svg className="w-7 h-7 transition-all duration-300 group-hover:drop-shadow-[0_0_12px_rgba(255,45,117,0.7)]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
          </a>
          <a href="https://www.instagram.com/rhythmboyzentertainment/" target="_blank" rel="noopener noreferrer"
            className="group text-muted hover:text-pink-400 transition-all duration-300" aria-label="Instagram">
            <svg className="w-7 h-7 transition-all duration-300 group-hover:drop-shadow-[0_0_12px_rgba(255,45,117,0.7)]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
            </svg>
          </a>
          <a href="https://www.facebook.com/Rhythmboyzofficial/" target="_blank" rel="noopener noreferrer"
            className="group text-muted hover:text-blue-400 transition-all duration-300" aria-label="Facebook">
            <svg className="w-7 h-7 transition-all duration-300 group-hover:drop-shadow-[0_0_12px_rgba(0,212,255,0.7)]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>
        </motion.div>
      </section>
    </div>
  );
}
