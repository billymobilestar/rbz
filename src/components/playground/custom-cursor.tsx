"use client";

import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const [rotation, setRotation] = useState(0);

  const springX = useSpring(0, { damping: 20, stiffness: 200 });
  const springY = useSpring(0, { damping: 20, stiffness: 200 });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    if (mq.matches) { setIsTouch(true); return; }

    let lastX = 0;
    let animFrame: number | undefined;

    const onMove = (e: MouseEvent) => {
      springX.set(e.clientX);
      springY.set(e.clientY);
      if (!visible) setVisible(true);

      // Spin the reel based on movement speed
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      setRotation((r) => r + dx * 0.8);
    };

    const onOver = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("a, button, [role='button']")) setHovering(true);
    };
    const onOut = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("a, button, [role='button']")) setHovering(false);
    };
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    window.addEventListener("mouseout", onOut);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mouseout", onOut);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
      if (animFrame) cancelAnimationFrame(animFrame);
    };
  }, [springX, springY, visible]);

  if (isTouch) return null;

  const size = hovering ? 44 : 32;
  const spokeCount = 8;

  return (
    <motion.div
      className="pointer-events-none fixed z-[10001]"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
        width: size,
        height: size,
        opacity: visible ? 1 : 0,
        transition: "width 0.2s, height 0.2s, opacity 0.15s",
      }}
    >
      {/* Film reel SVG */}
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full"
        style={{ transform: `rotate(${rotation}deg)`, transition: "transform 0.05s linear" }}
      >
        {/* Outer ring */}
        <circle cx="50" cy="50" r="46" fill="none" stroke="#e94560" strokeWidth="3" opacity="0.8" />

        {/* Sprocket holes (small circles around the edge) */}
        {Array.from({ length: spokeCount }).map((_, i) => {
          const angle = (i / spokeCount) * Math.PI * 2;
          const hx = 50 + Math.cos(angle) * 35;
          const hy = 50 + Math.sin(angle) * 35;
          return (
            <circle
              key={i}
              cx={hx}
              cy={hy}
              r="7"
              fill="none"
              stroke="#e94560"
              strokeWidth="2"
              opacity="0.6"
            />
          );
        })}

        {/* Center hub */}
        <circle cx="50" cy="50" r="10" fill="#e94560" opacity={hovering ? "0.9" : "0.5"} />
        <circle cx="50" cy="50" r="4" fill="#0a0a0f" />
      </svg>
    </motion.div>
  );
}
