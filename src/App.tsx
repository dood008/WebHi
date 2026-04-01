import "./App.css";
import { lazy, Suspense } from "react";
import StarField from "./components/StarField";
import GlowOrbs from "./components/GlowOrbs";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ScrollProgress from "./components/ScrollProgress";
import { motion, AnimatePresence } from "framer-motion";
import { easeOut } from "./lib/motion";

const AboutSection = lazy(() => import("./components/AboutSection"));
const SkillsSection = lazy(() => import("./components/SkillsSection"));
const ProjectsSection = lazy(() => import("./components/ProjectsSection"));
const ContactSection = lazy(() => import("./components/ContactSection"));
const Footer = lazy(() => import("./components/Footer"));

function App() {
  return (
    <div className="relative min-h-screen bg-[#050510] text-white font-sans selection:bg-emerald-500/30 selection:text-white">
      {/* Scroll progress bar */}
      <ScrollProgress />

      {/* Background effects */}
      <StarField />
      <GlowOrbs />

      {/* Noise overlay for glass texture */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.012]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          zIndex: 2,
        }}
      />

      {/* Content */}
      <AnimatePresence>
        <motion.div
          className="relative z-10"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            ease: easeOut,
          }}
        >
          <Navbar />
          <main>
            <HeroSection />
            <Suspense fallback={<div className="min-h-screen" />}>
              <AboutSection />
              <SkillsSection />
              <ProjectsSection />
              <ContactSection />
            </Suspense>
          </main>
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default App;
