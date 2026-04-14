"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const REEL_SPOKES = 8;

function FilmReel({ size = "w-32 h-32 md:w-48 md:h-48" }: { size?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={size}>
      <circle cx="100" cy="100" r="90" fill="none" stroke="#e94560" strokeWidth="4" opacity="0.6" />
      <circle cx="100" cy="100" r="70" fill="none" stroke="#e94560" strokeWidth="2" opacity="0.3" />
      {Array.from({ length: REEL_SPOKES }).map((_, i) => {
        const a = (i / REEL_SPOKES) * Math.PI * 2;
        return (
          <circle key={i} cx={100 + Math.cos(a) * 55} cy={100 + Math.sin(a) * 55} r="12"
            fill="none" stroke="#e94560" strokeWidth="2" opacity="0.5" />
        );
      })}
      {Array.from({ length: 3 }).map((_, i) => {
        const a = (i / 3) * Math.PI * 2;
        return (
          <line key={i} x1={100 + Math.cos(a) * 20} y1={100 + Math.sin(a) * 20}
            x2={100 + Math.cos(a) * 85} y2={100 + Math.sin(a) * 85}
            stroke="#e94560" strokeWidth="2" opacity="0.3" />
        );
      })}
      <circle cx="100" cy="100" r="18" fill="#e94560" opacity="0.6" />
      <circle cx="100" cy="100" r="8" fill="#050508" />
    </svg>
  );
}

export default function IntroSequence({ children }: { children: React.ReactNode }) {
  const [done, setDone] = useState(false);
  const [phase, setPhase] = useState(0);
  // 0 = reel spinning fast + film strips, 1 = reel slows + text forms, 2 = curtain split, 3 = done

  if (done) return <>{children}</>;

  return (
    <>
      <div style={{ opacity: 0, pointerEvents: "none", position: "fixed" }}>{children}</div>

      <AnimatePresence>
        {phase < 3 && (
          <motion.div
            className="fixed inset-0 z-10000 flex items-center justify-center overflow-hidden"
            style={{ background: "#050508" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* ── Phase 0: Fast spinning reel + film strips flying ── */}
            {phase === 0 && (
              <>
                {/* Top film strip racing left */}
                <motion.div
                  className="absolute top-[18%] left-0 flex"
                  initial={{ x: "0%" }}
                  animate={{ x: "-50%" }}
                  transition={{ duration: 0.6, ease: "linear", repeat: 3 }}
                  onAnimationComplete={() => setPhase(1)}
                >
                  {Array.from({ length: 40 }).map((_, i) => (
                    <div key={i} className="shrink-0 w-14 h-10 border border-primary/20 mx-0.5 rounded-sm bg-primary/5" />
                  ))}
                </motion.div>

                {/* Bottom film strip racing right */}
                <motion.div
                  className="absolute bottom-[18%] right-0 flex"
                  initial={{ x: "0%" }}
                  animate={{ x: "50%" }}
                  transition={{ duration: 0.6, ease: "linear", repeat: 3 }}
                >
                  {Array.from({ length: 40 }).map((_, i) => (
                    <div key={i} className="shrink-0 w-14 h-10 border border-primary/20 mx-0.5 rounded-sm bg-primary/5" />
                  ))}
                </motion.div>

                {/* Center reel — spinning very fast */}
                <motion.div
                  animate={{ rotate: 1440 }}
                  transition={{ duration: 1.8, ease: [0.4, 0, 0.2, 1] }}
                >
                  <FilmReel />
                </motion.div>

                {/* Sprocket holes on sides */}
                <div className="absolute left-4 top-0 bottom-0 flex flex-col justify-center gap-3 opacity-20">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div key={i} className="w-3 h-3 rounded-full border border-primary" />
                  ))}
                </div>
                <div className="absolute right-4 top-0 bottom-0 flex flex-col justify-center gap-3 opacity-20">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div key={i} className="w-3 h-3 rounded-full border border-primary" />
                  ))}
                </div>
              </>
            )}

            {/* ── Phase 1: Reel slows down + shrinks, text emerges ── */}
            {phase === 1 && (
              <div className="relative flex flex-col items-center justify-center">
                {/* Reel shrinks and fades behind text */}
                <motion.div
                  className="absolute"
                  initial={{ rotate: 0, scale: 1, opacity: 0.8 }}
                  animate={{ rotate: 360, scale: 0.2, opacity: 0 }}
                  transition={{ duration: 1.4, ease: "easeOut" }}
                  onAnimationComplete={() => setTimeout(() => setPhase(2), 300)}
                >
                  <FilmReel size="w-48 h-48 md:w-64 md:h-64" />
                </motion.div>

                {/* "RHYTHM BOYZ" — each letter flips in from behind the reel */}
                <div className="flex overflow-hidden" style={{ perspective: "600px" }}>
                  {"RHYTHM BOYZ".split("").map((char, i) => (
                    <motion.span
                      key={i}
                      className="font-display text-[11vw] md:text-[8vw] leading-none text-foreground inline-block"
                      initial={{ y: 60, opacity: 0, rotateX: -90 }}
                      animate={{ y: 0, opacity: 1, rotateX: 0 }}
                      transition={{
                        delay: 0.2 + i * 0.045,
                        duration: 0.5,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      {char === " " ? "\u00A0" : char}
                    </motion.span>
                  ))}
                </div>

                {/* "Entertainment" subtitle */}
                <motion.p
                  className="font-serif text-muted tracking-[0.4em] text-xs md:text-base mt-3 uppercase"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9, duration: 0.4 }}
                >
                  Entertainment
                </motion.p>

                {/* Red line accent */}
                <motion.div
                  className="w-20 h-[2px] bg-primary mt-5"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1, duration: 0.4 }}
                />
              </div>
            )}

            {/* ── Phase 2: Curtain split reveal ── */}
            {phase === 2 && (
              <>
                {/* Left curtain */}
                <motion.div
                  className="absolute inset-y-0 left-0 w-1/2"
                  style={{ background: "linear-gradient(90deg, #050508, #0a0a12)" }}
                  initial={{ x: 0 }}
                  animate={{ x: "-100%" }}
                  transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
                  onAnimationComplete={() => { setPhase(3); setDone(true); }}
                />
                {/* Right curtain */}
                <motion.div
                  className="absolute inset-y-0 right-0 w-1/2"
                  style={{ background: "linear-gradient(-90deg, #050508, #0a0a12)" }}
                  initial={{ x: 0 }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
                />
                {/* Center flash line */}
                <motion.div
                  className="absolute top-0 bottom-0 left-1/2 w-[2px] bg-primary"
                  initial={{ scaleY: 0, opacity: 1 }}
                  animate={{ scaleY: 1, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                />
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
