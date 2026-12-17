"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const COLORS = ["#B44B62", "#D39A54", "#F1DFC8", "#963C52", "#F2D8D8", "#F6EAE6"];
const PIECE_COUNT = 48;
const STORAGE_KEY = "Mrs Abidemi Bamidele-50th-confetti";

const PIECES = Array.from({ length: PIECE_COUNT }, (_, index) => ({
  left: (index * 37) % 100,
  delay: (index % 12) * 0.1,
  duration: 3.4 + ((index * 7) % 10) * 0.18,
  size: 6 + ((index * 3) % 8),
  rotation: (index * 47) % 360,
  drift: (index % 2 === 0 ? 1 : -1) * (10 + ((index * 5) % 40)),
  color: COLORS[index % COLORS.length],
}));

export default function CelebrationConfetti() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    try {
      if (window.sessionStorage.getItem(STORAGE_KEY)) return;
    } catch {
      // Storage can be unavailable in private browsing; the burst is still safe.
    }

    const show = window.setTimeout(() => {
      setActive(true);
      try {
        window.sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Keep the burst even if the session can't be marked.
      }
    }, 0);
    const hide = window.setTimeout(() => setActive(false), 9000);

    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, []);

  if (!active) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      aria-hidden="true"
    >
      {PIECES.map((piece, index) => (
        <motion.span
          key={index}
          initial={{
            y: "-12vh",
            x: 0,
            opacity: 0,
            rotate: piece.rotation,
          }}
          animate={{
            y: "112vh",
            x: piece.drift,
            opacity: [0, 1, 1, 0],
            rotate: piece.rotation + 240,
          }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            ease: "linear",
          }}
          style={{
            left: `${piece.left}%`,
            width: piece.size,
            height: piece.size * 0.5,
            backgroundColor: piece.color,
            borderRadius: 2,
          }}
          className="absolute top-0"
        />
      ))}
    </div>
  );
}
