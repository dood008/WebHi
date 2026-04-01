import type { Transition, Variants } from "framer-motion";

// ── Optimized Spring Configs ──────────────────────────────────
// Tuned for snappy, authkit-inspired feel with minimal overshoot
export const spring: Transition = {
  type: "spring",
  mass: 0.8,
  stiffness: 100,
  damping: 20,
};

export const springSnap: Transition = {
  type: "spring",
  mass: 0.4,
  stiffness: 300,
  damping: 28,
};

export const springGentle: Transition = {
  type: "spring",
  mass: 0.8,
  stiffness: 70,
  damping: 18,
};

export const springBouncy: Transition = {
  type: "spring",
  mass: 0.5,
  stiffness: 200,
  damping: 14,
};

export const springSmooth: Transition = {
  type: "spring",
  mass: 0.6,
  stiffness: 90,
  damping: 20,
};

// ── Easing (authkit-inspired clean curves) ────────────────────
export const easeOut = [0.16, 1, 0.3, 1] as const;
export const easeInOut = [0.65, 0, 0.35, 1] as const;

// ── Stagger Containers (standardized 0.1s delays) ─────────────
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

export const staggerSlow: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

export const staggerFast: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

export const staggerWave: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
      staggerDirection: 1,
    },
  },
};

// ── Item Variants (using transform + opacity only for perf) ───
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: easeOut,
    },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: easeOut,
    },
  },
};

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: easeOut,
    },
  },
};

export const scaleUp: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: easeOut,
    },
  },
};

export const scaleRotate: Variants = {
  hidden: { opacity: 0, scale: 0.85, rotate: -3 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: springBouncy,
  },
};

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: easeOut,
    },
  },
};

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: easeOut,
    },
  },
};

export const popIn: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: springBouncy,
  },
};

export const flipUp: Variants = {
  hidden: { opacity: 0, rotateX: 30, y: 20 },
  visible: {
    opacity: 1,
    rotateX: 0,
    y: 0,
    transition: spring,
  },
};

// ── Hover / Tap (GPU-friendly, transform-only) ────────────────
export const hoverLift = {
  whileHover: { y: -4, transition: springSnap },
  whileTap: { scale: 0.98, transition: springSnap },
};

export const hoverScale = {
  whileHover: { scale: 1.03, transition: springSnap },
  whileTap: { scale: 0.97, transition: springSnap },
};

export const hoverGlow = {
  whileHover: {
    y: -2,
    boxShadow: "0 0 30px rgba(16, 185, 129, 0.12), 0 0 60px rgba(16, 185, 129, 0.04)",
    transition: springSnap,
  },
  whileTap: { scale: 0.98, transition: springSnap },
};

export const hoverTilt = {
  whileHover: {
    rotateY: 4,
    rotateX: -2,
    y: -3,
    transition: springSnap,
  },
  whileTap: { scale: 0.97, transition: springSnap },
};

// ── Float / Breathing (CSS-perf-friendly loops) ───────────────
export const floatAnimation = {
  y: [0, -10, 0],
  transition: {
    duration: 5,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
};

export const floatSlow = {
  y: [0, -6, 0],
  x: [0, 3, 0],
  transition: {
    duration: 7,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
};

export const breathe = {
  scale: [1, 1.03, 1],
  opacity: [0.7, 1, 0.7],
  transition: {
    duration: 3,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
};

export const pulseGlow = {
  opacity: [0.5, 1, 0.5],
  transition: {
    duration: 2.5,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
};

export const shimmer = {
  backgroundPosition: ["200% 0", "-200% 0"],
  transition: {
    duration: 4,
    repeat: Infinity,
    ease: "linear" as const,
  },
};

export const rotateInfinite = {
  rotate: [0, 360],
  transition: {
    duration: 20,
    repeat: Infinity,
    ease: "linear" as const,
  },
};

// ── Page Transitions (authkit-inspired) ────────────────────────
export const pageTransition: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: easeOut,
      staggerChildren: 0.1,
    },
  },
};

// ── Section Divider ─────────────────────────────────────────
export const lineExpand: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: {
      duration: 0.7,
      ease: easeOut,
    },
  },
};

// ── Glass-specific reveal ────────────────────────────────────
export const glassReveal: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: easeOut,
    },
  },
};
