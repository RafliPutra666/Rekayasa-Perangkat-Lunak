import { useEffect, useState } from "react";
import { motion } from "motion/react";

interface Petal {
  id: number;
  x: number; // percentage width
  size: number; // px
  duration: number; // seconds
  delay: number; // seconds
  opacity: number;
  rotationSpeed: number;
  swayDistance: number;
}

export default function FloatingPetals() {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    // Generate randomized elements on mount to avoid SSR mismatch and ensure dynamic variation
    const items = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // 0% to 100% of viewport width
      size: 12 + Math.random() * 12, // 12px to 24px
      duration: 10 + Math.random() * 8, // 10s to 18s
      delay: Math.random() * 6, // 0s to 6s
      opacity: 0.3 + Math.random() * 0.5, // 0.3 to 0.8
      rotationSpeed: (Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 180), // 180 to 360 deg
      swayDistance: 20 + Math.random() * 40, // 20px to 60px sway
    }));
    setPetals(items);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute"
          style={{
            left: `${petal.x}%`,
            top: "-10%",
            width: petal.size,
            height: petal.size,
            opacity: petal.opacity,
          }}
          initial={{ y: "-10%", x: 0, rotate: 0 }}
          animate={{
            y: "110vh",
            x: [
              0,
              petal.swayDistance,
              -petal.swayDistance,
              petal.swayDistance / 2,
              0,
            ],
            rotate: [0, petal.rotationSpeed],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {/* Elegant Rose Petal SVG or soft pink blossom icon */}
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="text-brand-rose/80 w-full h-full drop-shadow-sm"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
