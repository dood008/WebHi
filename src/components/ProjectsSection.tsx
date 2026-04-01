import { motion } from "framer-motion";
import { ExternalLink, Github, Folder } from "lucide-react";
import { siteData } from "../data/siteData";
import GlassCard from "./GlassCard";
import {
  springSnap,
  staggerContainer,
  staggerSlow,
  fadeUp,
  scaleUp,
  lineExpand,
  easeOut,
} from "../lib/motion";

function SparklesIcon({ size, ...props }: { size: number } & React.SVGAttributes<SVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="M5 3v4" />
      <path d="M19 17v4" />
      <path d="M3 5h4" />
      <path d="M17 19h4" />
    </svg>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative py-20 sm:py-32 px-4 sm:px-6">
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
            Projects
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white/90 mb-4 sm:mb-6"
          >
            What I&apos;ve Built
          </motion.h2>
          <motion.div
            variants={lineExpand}
            className="w-16 h-1 bg-gradient-to-r from-emerald-500 to-violet-500 mx-auto rounded-full origin-center"
          />
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerSlow}
        >
          {siteData.projects.map((project) => (
            <motion.div key={project.title} variants={scaleUp}>
              <GlassCard
                className="p-5 sm:p-6 h-full flex flex-col group"
                glowColor={project.featured ? "rgba(16,185,129,0.06)" : undefined}
                tilt
                depth="medium"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-3 sm:mb-4">
                  <motion.div
                    className="p-2 sm:p-2.5 rounded-xl bg-emerald-500/[0.06] border border-emerald-500/10 backdrop-blur-sm"
                    whileHover={{ rotate: -15, scale: 1.15 }}
                    transition={springSnap}
                  >
                    <Folder size={20} className="text-emerald-400 sm:w-[22px] sm:h-[22px]" />
                  </motion.div>
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    {project.githubUrl && (
                      <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 sm:p-2 text-white/30 hover:text-white/80 transition-colors duration-300"
                        whileHover={{ y: -3, rotate: 5 }}
                        whileTap={{ scale: 0.9 }}
                        transition={springSnap}
                      >
                        <Github size={16} className="sm:w-[18px] sm:h-[18px]" />
                      </motion.a>
                    )}
                    {project.liveUrl && (
                      <motion.a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 sm:p-2 text-white/30 hover:text-emerald-400 transition-colors duration-300"
                        whileHover={{ y: -3, rotate: -5 }}
                        whileTap={{ scale: 0.9 }}
                        transition={springSnap}
                      >
                        <ExternalLink size={16} className="sm:w-[18px] sm:h-[18px]" />
                      </motion.a>
                    )}
                  </div>
                </div>

                {/* Title & Description */}
                <motion.h3
                  className="text-lg sm:text-xl font-semibold text-white/90 mb-2 sm:mb-3 group-hover:text-emerald-300 transition-colors duration-300"
                >
                  {project.title}
                </motion.h3>
                <p className="text-white/40 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-5 flex-1">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {project.technologies.map((tech, i) => (
                    <motion.span
                      key={tech}
                      className="px-2 sm:px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-xs rounded-md bg-white/[0.04] backdrop-blur-sm border border-white/[0.06] text-white/50"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        ease: easeOut,
                        delay: 0.1 * i,
                      }}
                      whileHover={{
                        color: "rgba(16,185,129,0.9)",
                        borderColor: "rgba(16,185,129,0.25)",
                        scale: 1.05,
                        y: -2,
                      }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                {/* Featured badge */}
                {project.featured && (
                  <motion.div
                    className="absolute top-3 sm:top-4 right-3 sm:right-4 w-2 h-2 rounded-full bg-emerald-400"
                    animate={{
                      boxShadow: [
                        "0 0 0px rgba(16,185,129,0)",
                        "0 0 12px rgba(16,185,129,0.5)",
                        "0 0 0px rgba(16,185,129,0)",
                      ],
                      scale: [1, 1.2, 1],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
              </GlassCard>
            </motion.div>
          ))}

          {/* "More coming" placeholder */}
          <motion.div variants={scaleUp}>
            <GlassCard className="p-5 sm:p-6 h-full flex flex-col items-center justify-center min-h-[200px] sm:min-h-[250px]" hover={false} depth="light">
              <motion.div
                className="text-white/10 mb-3"
                animate={{
                  rotate: [0, 360],
                  scale: [1, 1.08, 1],
                }}
                transition={{
                  rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                  scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                }}
              >
                <SparklesIcon size={28} className="sm:w-8 sm:h-8" />
              </motion.div>
              <motion.p
                className="text-white/20 text-xs sm:text-sm text-center"
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                More projects coming soon
              </motion.p>
            </GlassCard>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
