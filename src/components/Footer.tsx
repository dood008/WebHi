import { motion } from "framer-motion";
import { siteData } from "../data/siteData";
import { fadeUp, staggerContainer, lineExpand } from "../lib/motion";

export default function Footer() {
  return (
    <motion.footer
      className="relative py-8 sm:py-12 px-4 sm:px-6 border-t border-white/[0.04]"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      variants={staggerContainer}
    >
      <div className="max-w-6xl mx-auto text-center">
        <motion.div
          variants={lineExpand}
          className="w-12 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mx-auto mb-6 sm:mb-8 origin-center"
        />
        <motion.p variants={fadeUp} className="text-white/20 text-xs sm:text-sm">
          {siteData.footer.text}
        </motion.p>
        <motion.p variants={fadeUp} className="text-white/10 text-[10px] sm:text-xs mt-1.5 sm:mt-2">
          {"\u00A9"} {siteData.footer.year} {"\u2014"} Built with{" "}
          <motion.span
            className="inline-block text-rose-400/40"
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 8, -8, 0],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            {"\u2665"}
          </motion.span>{" "}
          and React
        </motion.p>

        {/* Back to top */}
        <motion.button
          variants={fadeUp}
          onClick={() => {
            const el = document.querySelector("#home");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          className="mt-4 sm:mt-6 inline-flex items-center gap-1.5 text-[10px] sm:text-xs text-white/15 hover:text-emerald-400/50 transition-colors duration-500 uppercase tracking-widest"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.span
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            {"\u2191"}
          </motion.span>
          Back to top
        </motion.button>
      </div>
    </motion.footer>
  );
}
