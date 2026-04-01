import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteData } from "../data/siteData";
import { springSnap, fadeUp, staggerContainer, easeOut } from "../lib/motion";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  useEffect(() => {
    const handleScroll = () => {
      const sections = siteData.navLinks.map((l) => l.href);
      let current = "#home";
      for (const href of sections) {
        const el = document.querySelector(href);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150) current = href;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = useCallback((href: string) => {
    setIsMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsMobileOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-[#050510]/60 backdrop-blur-2xl border-b border-white/[0.06] shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
          : "bg-transparent"
      }`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: easeOut, delay: 0.1 }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.button
          onClick={() => handleNavClick("#home")}
          className="text-lg sm:text-xl font-bold tracking-tight group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={springSnap}
        >
          <motion.span
            className="bg-gradient-to-r from-emerald-400 via-teal-400 to-violet-400 bg-clip-text text-transparent"
            animate={{
              backgroundPosition: ["0% center", "100% center", "0% center"],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            style={{ backgroundSize: "200% auto" }}
          >
            {siteData.personal.firstName}
          </motion.span>
          <span className="text-white/30 group-hover:text-white/60 transition-colors duration-300">.dev</span>
        </motion.button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {siteData.navLinks.map((link, i) => (
            <motion.button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className={`relative px-4 py-2 text-sm rounded-lg transition-colors duration-300 ${
                activeSection === link.href
                  ? "text-emerald-400"
                  : "text-white/50 hover:text-white"
              }`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: easeOut, delay: 0.2 + i * 0.1 }}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
            >
              {link.label}
              {activeSection === link.href && (
                <motion.div
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-emerald-400"
                  layoutId="navIndicator"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
          {siteData.socials.github && (
            <motion.a
              href={siteData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 px-4 py-2 text-sm bg-white/[0.04] backdrop-blur-lg border border-white/[0.08] rounded-lg text-white/70 hover:text-white hover:bg-white/[0.08] hover:border-emerald-500/25 transition-all duration-300"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: easeOut, delay: 0.7 }}
              whileHover={{ y: -1, boxShadow: "0 0 20px rgba(16,185,129,0.08)" }}
              whileTap={{ scale: 0.97 }}
            >
              GitHub
            </motion.a>
          )}
        </div>

        {/* Mobile Toggle */}
        <motion.button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="md:hidden p-2 text-white/50 hover:text-white transition-colors"
          whileTap={{ scale: 0.9 }}
          transition={springSnap}
        >
          <AnimatePresence mode="wait">
            {isMobileOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                transition={springSnap}
              >
                <X size={24} />
              </motion.div>
            ) : (
              <motion.div
                key="open"
                initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
                transition={springSnap}
              >
                <Menu size={24} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Mobile Menu - glassmorphism overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            className="md:hidden bg-[#050510]/90 backdrop-blur-2xl border-t border-white/[0.06] overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", mass: 0.4, stiffness: 200, damping: 25 }}
          >
            <motion.div
              className="px-4 sm:px-6 py-4 flex flex-col gap-1"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              {siteData.navLinks.map((link) => (
                <motion.button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`px-4 py-3 text-left rounded-lg transition-all duration-300 ${
                    activeSection === link.href
                      ? "text-emerald-400 bg-emerald-500/[0.06]"
                      : "text-white/50 hover:text-white hover:bg-white/[0.04]"
                  }`}
                  variants={fadeUp}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="flex items-center gap-3">
                    {activeSection === link.href && (
                      <motion.span
                        className="w-1.5 h-1.5 rounded-full bg-emerald-400"
                        layoutId="mobileNavIndicator"
                        transition={springSnap}
                      />
                    )}
                    {link.label}
                  </span>
                </motion.button>
              ))}
              {siteData.socials.github && (
                <motion.a
                  href={siteData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3 text-white/50 hover:text-white hover:bg-white/[0.04] rounded-lg transition-all duration-300"
                  variants={fadeUp}
                  whileTap={{ scale: 0.98 }}
                >
                  GitHub
                </motion.a>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
