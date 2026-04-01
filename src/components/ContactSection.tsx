import { motion } from "framer-motion";
import { Mail, Github, Linkedin, ArrowUpRight } from "lucide-react";
import { siteData } from "../data/siteData";
import GlassCard from "./GlassCard";
import {
  springSnap,
  staggerContainer,
  staggerSlow,
  fadeUp,
  scaleUp,
  lineExpand,
} from "../lib/motion";

export default function ContactSection() {
  const contactLinks = [
    ...(siteData.personal.email
      ? [
          {
            icon: Mail,
            label: "Email",
            value: siteData.personal.email,
            href: `mailto:${siteData.personal.email}`,
            color: "emerald" as const,
          },
        ]
      : []),
    ...(siteData.socials.github
      ? [
          {
            icon: Github,
            label: "GitHub",
            value: siteData.socials.github.replace("https://github.com/", "@"),
            href: siteData.socials.github,
            color: "violet" as const,
          },
        ]
      : []),
    ...(siteData.socials.linkedin
      ? [
          {
            icon: Linkedin,
            label: "LinkedIn",
            value: "LinkedIn Profile",
            href: siteData.socials.linkedin,
            color: "blue" as const,
          },
        ]
      : []),
  ];

  const colorStyles = {
    emerald: {
      iconBg: "bg-emerald-500/[0.08]",
      iconBorder: "border-emerald-500/15",
      iconColor: "text-emerald-400",
      glow: "rgba(16,185,129,0.08)",
    },
    violet: {
      iconBg: "bg-violet-500/[0.08]",
      iconBorder: "border-violet-500/15",
      iconColor: "text-violet-400",
      glow: "rgba(139,92,246,0.08)",
    },
    blue: {
      iconBg: "bg-blue-500/[0.08]",
      iconBorder: "border-blue-500/15",
      iconColor: "text-blue-400",
      glow: "rgba(59,130,246,0.08)",
    },
  };

  return (
    <section id="contact" className="relative py-20 sm:py-32 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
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
            Contact
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white/90 mb-4 sm:mb-6"
          >
            Get In Touch
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-white/40 max-w-lg mx-auto text-sm sm:text-base px-4"
          >
            I&apos;m always open to discussing new projects, creative ideas, or
            opportunities to be part of something amazing.
          </motion.p>
          <motion.div
            variants={lineExpand}
            className="w-16 h-1 bg-gradient-to-r from-emerald-500 to-violet-500 mx-auto rounded-full mt-5 sm:mt-6 origin-center"
          />
        </motion.div>

        {/* Contact Links */}
        <motion.div
          className="grid sm:grid-cols-2 gap-3 sm:gap-4 max-w-2xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerSlow}
        >
          {contactLinks.map((link, i) => {
            const styles = colorStyles[link.color];
            return (
              <motion.div
                key={link.label}
                variants={scaleUp}
                custom={i}
              >
                <motion.a
                  href={link.href}
                  target={link.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="block"
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={springSnap}
                >
                  <GlassCard className="p-5 sm:p-6 group" glowColor={styles.glow} depth="medium">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <motion.div
                        className={`p-2.5 sm:p-3 rounded-xl ${styles.iconBg} ${styles.iconBorder} border backdrop-blur-sm`}
                        whileHover={{ rotate: -10, scale: 1.15 }}
                        transition={springSnap}
                      >
                        <link.icon size={20} className={`${styles.iconColor} sm:w-[22px] sm:h-[22px]`} />
                      </motion.div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] sm:text-xs text-white/30 uppercase tracking-wider mb-0.5 sm:mb-1">
                          {link.label}
                        </p>
                        <p className="text-white/70 text-xs sm:text-sm truncate group-hover:text-white transition-colors duration-300">
                          {link.value}
                        </p>
                      </div>
                      <motion.div
                        animate={{ x: [0, 3, 0], y: [0, -3, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
                      >
                        <ArrowUpRight
                          size={14}
                          className="text-white/10 group-hover:text-white/50 transition-colors duration-300 sm:w-4 sm:h-4"
                        />
                      </motion.div>
                    </div>
                  </GlassCard>
                </motion.a>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
