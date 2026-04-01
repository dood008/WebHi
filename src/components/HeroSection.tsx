import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Github, Mail } from "lucide-react";
import { siteData } from "../data/siteData";
import {
  springSnap,
  staggerContainer,
  fadeUp,
  floatAnimation,
  easeOut,
} from "../lib/motion";
import { useRef } from "react";

function AnimatedName({ name }: { name: string }) {
  return (
    <motion.span className="inline-block" aria-label={name}>
      {name.split("").map((char, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 0.5,
            ease: easeOut,
            delay: 0.4 + i * 0.04,
          }}
          whileHover={{
            y: -6,
            color: "rgb(52, 211, 153)",
            transition: { type: "spring", stiffness: 400, damping: 15 },
          }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.span>
  );
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Radial gradient spotlight with parallax */}
      <motion.div className="absolute inset-0 pointer-events-none" style={{ y: bgY }}>
        <motion.div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] sm:w-[800px] sm:h-[600px] bg-gradient-radial from-emerald-500/[0.06] via-transparent to-transparent gpu-accelerate"
          animate={{
            scale: [1, 1.04, 1],
            opacity: [0.7, 1, 0.7],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] bg-gradient-radial from-violet-500/[0.04] via-transparent to-transparent gpu-accelerate"
          animate={{
            scale: [1, 1.06, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </motion.div>

      <motion.div
        className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        {/* Badge - glassmorphism pill */}
        <motion.div variants={fadeUp} className="mb-6 sm:mb-8 inline-flex">
          <motion.span
            className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full
              bg-emerald-500/[0.06] backdrop-blur-xl border border-emerald-500/15
              text-emerald-400 text-xs sm:text-sm font-medium tracking-wide
              shadow-[0_0_20px_rgba(16,185,129,0.06)]"
            animate={{
              boxShadow: [
                "0 0 0px rgba(16,185,129,0)",
                "0 0 20px rgba(16,185,129,0.12)",
                "0 0 0px rgba(16,185,129,0)",
              ],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 30px rgba(16,185,129,0.18)",
            }}
          >
            <motion.span
              className="w-2 h-2 rounded-full bg-emerald-400"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [1, 0.5, 1],
              }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
            {siteData.personal.subtitle}
          </motion.span>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={fadeUp}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight mb-4 sm:mb-6"
        >
          <span className="text-white/90">
            <AnimatedName name={siteData.personal.name} />
          </span>
        </motion.h1>

        {/* Title with gradient animation */}
        <motion.div variants={fadeUp} className="mb-3 sm:mb-4">
          <motion.span
            className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium bg-gradient-to-r from-emerald-400 via-teal-300 to-violet-400 bg-clip-text text-transparent"
            style={{ backgroundSize: "200% auto" }}
            animate={{
              backgroundPosition: ["0% center", "100% center", "0% center"],
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
          >
            {siteData.personal.title}
          </motion.span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          variants={fadeUp}
          className="text-white/40 text-base sm:text-lg max-w-xl mx-auto mb-8 sm:mb-10 leading-relaxed px-4"
        >
          {siteData.personal.tagline}
        </motion.p>

        {/* Buttons - glassmorphism style */}
        <motion.div
          variants={fadeUp}
          className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4"
        >
          {/* Primary CTA */}
          <motion.button
            onClick={() => handleScroll("#projects")}
            className="group relative px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl font-medium text-sm
              bg-gradient-to-r from-emerald-500 to-teal-500
              text-white shadow-[0_0_30px_rgba(16,185,129,0.15)]
              overflow-hidden w-full sm:w-auto"
            whileHover={{
              y: -2,
              boxShadow: "0 0 50px rgba(16,185,129,0.3)",
              scale: 1.02,
            }}
            whileTap={{ scale: 0.97 }}
            transition={springSnap}
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              View My Work
              <motion.span
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowDown size={16} />
              </motion.span>
            </span>
            <motion.span
              className="absolute inset-0 bg-gradient-to-r from-teal-500 to-emerald-500"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>

          {/* GitHub - glass button */}
          {siteData.socials.github && (
            <motion.a
              href={siteData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group px-6 py-3 sm:py-3.5 rounded-xl font-medium text-sm
                bg-white/[0.04] backdrop-blur-lg border border-white/[0.08]
                text-white/70 hover:text-white hover:border-white/[0.15]
                flex items-center justify-center gap-2 transition-[color,border-color] duration-300 w-full sm:w-auto
                shadow-[0_4px_16px_rgba(0,0,0,0.2)]"
              whileHover={{
                y: -2,
                boxShadow: "0 0 30px rgba(255,255,255,0.05)",
                scale: 1.02,
              }}
              whileTap={{ scale: 0.97 }}
              transition={springSnap}
            >
              <motion.span
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <Github size={16} />
              </motion.span>
              GitHub
            </motion.a>
          )}

          {/* Contact - glass button */}
          <motion.button
            onClick={() => handleScroll("#contact")}
            className="group px-6 py-3 sm:py-3.5 rounded-xl font-medium text-sm
              bg-white/[0.04] backdrop-blur-lg border border-white/[0.08]
              text-white/70 hover:text-white hover:border-violet-500/25
              flex items-center justify-center gap-2 transition-[color,border-color] duration-300 w-full sm:w-auto
              shadow-[0_4px_16px_rgba(0,0,0,0.2)]"
            whileHover={{
              y: -2,
              boxShadow: "0 0 30px rgba(139,92,246,0.08)",
              scale: 1.02,
            }}
            whileTap={{ scale: 0.97 }}
            transition={springSnap}
          >
            <motion.span
              animate={{ rotate: [0, 8, -8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 3 }}
            >
              <Mail size={16} />
            </motion.span>
            Contact
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <motion.div
          className="flex flex-col items-center gap-2 cursor-pointer group"
          onClick={() => handleScroll("#about")}
          animate={floatAnimation}
          whileHover={{ scale: 1.1 }}
        >
          <motion.span
            className="text-[10px] sm:text-xs text-white/20 uppercase tracking-[0.2em] group-hover:text-emerald-400/50 transition-colors duration-500"
          >
            Scroll
          </motion.span>
          <div className="w-5 h-8 rounded-full border border-white/10 flex justify-center pt-1.5 group-hover:border-emerald-500/25 transition-colors duration-500 backdrop-blur-sm">
            <motion.div
              className="w-1 h-1 rounded-full bg-emerald-400/60"
              animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
