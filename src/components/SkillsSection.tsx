import { motion } from "framer-motion";
import { Monitor, Server, Wrench, Sparkles, type LucideIcon } from "lucide-react";
import { siteData } from "../data/siteData";
import GlassCard from "./GlassCard";
import {
  springSnap,
  staggerContainer,
  staggerWave,
  fadeUp,
  scaleUp,
  lineExpand,
  easeOut,
} from "../lib/motion";

const iconMap: Record<string, LucideIcon> = {
  monitor: Monitor,
  server: Server,
  wrench: Wrench,
  sparkles: Sparkles,
};

const categoryColors: Record<string, { text: string; bg: string; border: string; glow: string }> = {
  Frontend: {
    text: "text-emerald-400",
    bg: "bg-emerald-500/[0.06]",
    border: "border-emerald-500/10",
    glow: "rgba(16,185,129,0.08)",
  },
  Backend: {
    text: "text-violet-400",
    bg: "bg-violet-500/[0.06]",
    border: "border-violet-500/10",
    glow: "rgba(139,92,246,0.08)",
  },
  "Tools & Platforms": {
    text: "text-amber-400",
    bg: "bg-amber-500/[0.06]",
    border: "border-amber-500/10",
    glow: "rgba(245,158,11,0.08)",
  },
  Other: {
    text: "text-rose-400",
    bg: "bg-rose-500/[0.06]",
    border: "border-rose-500/10",
    glow: "rgba(244,63,94,0.08)",
  },
};

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-20 sm:py-32 px-4 sm:px-6">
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
            Skills
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white/90 mb-4 sm:mb-6"
          >
            What I Work With
          </motion.h2>
          <motion.div
            variants={lineExpand}
            className="w-16 h-1 bg-gradient-to-r from-violet-500 to-emerald-500 mx-auto rounded-full origin-center"
          />
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          className="grid sm:grid-cols-2 gap-4 sm:gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerWave}
        >
          {siteData.skills.map((category, catIdx) => {
            const Icon = iconMap[category.icon] || Sparkles;
            const colors = categoryColors[category.category] || categoryColors.Other;

            return (
              <motion.div
                key={category.category}
                variants={scaleUp}
                custom={catIdx}
              >
                <GlassCard
                  className="p-5 sm:p-6"
                  glowColor={colors.glow}
                  tilt
                  depth="medium"
                >
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-4 sm:mb-5">
                    <motion.div
                      className={`p-2 sm:p-2.5 rounded-xl ${colors.bg} ${colors.border} border backdrop-blur-sm`}
                      whileHover={{ rotate: 15, scale: 1.15 }}
                      transition={springSnap}
                    >
                      <Icon size={18} className={`${colors.text} sm:w-5 sm:h-5`} />
                    </motion.div>
                    <h3 className="text-base sm:text-lg font-semibold text-white/80">
                      {category.category}
                    </h3>
                  </div>

                  {/* Skill Tags */}
                  <div className="flex flex-wrap gap-2">
                    {category.items.map((skill, i) => (
                      <motion.span
                        key={skill}
                        className={`px-2.5 sm:px-3 py-1 sm:py-1.5 text-xs sm:text-sm rounded-lg ${colors.bg} ${colors.border} border ${colors.text} cursor-default backdrop-blur-sm`}
                        initial={{ opacity: 0, scale: 0.6, y: 10 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.4,
                          ease: easeOut,
                          delay: 0.1 * i + catIdx * 0.1,
                        }}
                        whileHover={{
                          scale: 1.1,
                          y: -3,
                          boxShadow: `0 0 20px ${colors.glow}`,
                          transition: { type: "spring", stiffness: 400, damping: 15 },
                        }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
