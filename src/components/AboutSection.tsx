import { motion, useMotionValue, useTransform, animate, useInView } from "framer-motion";
import { MapPin, Calendar, Code2, Heart } from "lucide-react";
import { siteData } from "../data/siteData";
import GlassCard from "./GlassCard";
import {
  spring,
  springSnap,
  staggerContainer,
  staggerSlow,
  fadeUp,
  scaleUp,
  slideInLeft,
  slideInRight,
  lineExpand,
  easeOut,
} from "../lib/motion";
import { useEffect, useMemo, useRef } from "react";

function AnimatedCounter({ value, inView }: { value: string; inView: boolean }) {
  const parsed = useMemo(() => {
    const match = value.match(/^(\d+)/);
    return {
      numericTarget: match ? parseInt(match[1]) : null,
      suffix: value.replace(/^\d+/, ""),
    };
  }, [value]);
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));
  const displayRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!inView || parsed.numericTarget === null) return;
    const controls = animate(count, parsed.numericTarget, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
    });
    const unsub = rounded.on("change", (v) => {
      if (displayRef.current) displayRef.current.textContent = `${v}${parsed.suffix}`;
    });
    return () => { controls.stop(); unsub(); };
  }, [inView, count, rounded, parsed]);

  return (
    <motion.span
      className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent"
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={spring}
    >
      <span ref={displayRef}>{parsed.numericTarget !== null ? "0" + parsed.suffix : value}</span>
    </motion.span>
  );
}

export default function AboutSection() {
  const infoItems = [
    { icon: MapPin, label: "Location", value: siteData.personal.location },
    { icon: Calendar, label: "Age", value: `${siteData.personal.age} years old` },
    { icon: Code2, label: "Focus", value: siteData.personal.title },
    { icon: Heart, label: "Passion", value: "Building creative software" },
  ];

  return (
    <section id="about" className="relative py-20 sm:py-32 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          <motion.span
            variants={fadeUp}
            className="inline-block text-xs sm:text-sm uppercase tracking-[0.3em] text-emerald-400/70 mb-3 sm:mb-4"
          >
            About Me
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white/90 mb-4 sm:mb-6"
          >
            Who I Am
          </motion.h2>
          <motion.div
            variants={lineExpand}
            className="w-16 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 mx-auto rounded-full origin-center"
          />
        </motion.div>

        {/* Bio + Info Grid */}
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {/* Bio Card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={slideInLeft}
          >
            <GlassCard className="p-6 sm:p-8 h-full" hover={false} depth="medium">
              <motion.p
                className="text-white/60 leading-relaxed text-base sm:text-lg"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3, ease: easeOut }}
              >
                {siteData.personal.bio}
              </motion.p>
              <div className="mt-5 sm:mt-6 flex flex-wrap gap-2">
                {["Curious", "Creative", "Persistent"].map((trait, i) => (
                  <motion.span
                    key={trait}
                    className="px-3 py-1 text-xs rounded-full bg-emerald-500/[0.08] backdrop-blur-sm text-emerald-400/80 border border-emerald-500/10"
                    initial={{ opacity: 0, scale: 0.5, y: 10 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, ease: easeOut, delay: 0.5 + i * 0.1 }}
                    whileHover={{
                      scale: 1.1,
                      backgroundColor: "rgba(16,185,129,0.12)",
                      boxShadow: "0 0 15px rgba(16,185,129,0.08)",
                    }}
                  >
                    {trait}
                  </motion.span>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Info Grid */}
          <motion.div
            className="grid grid-cols-2 gap-3 sm:gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            {infoItems.map((item, i) => (
              <motion.div
                key={item.label}
                variants={i % 2 === 0 ? scaleUp : slideInRight}
              >
                <GlassCard className="p-4 sm:p-5" depth="light">
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.15 }}
                    transition={springSnap}
                  >
                    <item.icon size={18} className="text-emerald-400/60 mb-2 sm:mb-3 sm:w-5 sm:h-5" />
                  </motion.div>
                  <p className="text-[10px] sm:text-xs text-white/30 uppercase tracking-wider mb-1">
                    {item.label}
                  </p>
                  <p className="text-white/80 font-medium text-xs sm:text-sm">{item.value}</p>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats */}
        <StatsGrid />
      </div>
    </section>
  );
}

function StatsGrid() {
  const statsRef = useRef(null);
  const isInView = useInView(statsRef, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={statsRef}
      className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={staggerSlow}
    >
      {siteData.stats.map((stat) => (
        <motion.div key={stat.label} variants={scaleUp}>
          <GlassCard className="p-4 sm:p-6 text-center group" depth="light">
            <AnimatedCounter value={stat.value} inView={isInView} />
            <motion.p
              className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-white/40 group-hover:text-white/60 transition-colors duration-300"
            >
              {stat.label}
            </motion.p>
          </GlassCard>
        </motion.div>
      ))}
    </motion.div>
  );
}
