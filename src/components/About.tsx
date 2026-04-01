import { motion } from 'framer-motion';
import { Code2, Palette, Rocket, Sparkles } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const highlights = [
  {
    icon: Code2,
    title: 'Clean Code',
    description: 'Writing maintainable, scalable code with modern best practices and design patterns.',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Creating intuitive, beautiful interfaces that delight users and drive engagement.',
  },
  {
    icon: Rocket,
    title: 'Performance',
    description: 'Optimizing every aspect for blazing-fast load times and smooth interactions.',
  },
  {
    icon: Sparkles,
    title: 'Innovation',
    description: 'Staying on the cutting edge with the latest frameworks, tools, and techniques.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function About() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="relative py-24 sm:py-32 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
        >
          {/* Section header */}
          <motion.div variants={itemVariants} className="text-center mb-16 sm:mb-20">
            <span className="text-accent-blue text-sm font-medium tracking-wider uppercase mb-3 block">
              About Me
            </span>
            <h2 className="section-heading text-white mb-6">
              Crafting Digital Experiences
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
              I&apos;m a passionate full-stack developer with a keen eye for design and a love for
              building exceptional web applications. With expertise spanning frontend and backend
              technologies, I bring ideas to life with precision and creativity.
            </p>
          </motion.div>

          {/* Highlight cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                variants={itemVariants}
                custom={i}
                className="glass-card glass-card-hover glow-border p-6 sm:p-8 text-center group"
              >
                <motion.div
                  className="w-12 h-12 rounded-xl bg-accent-blue/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-accent-blue/20 transition-colors duration-300"
                  whileHover={{ rotate: 5, scale: 1.05 }}
                >
                  <item.icon size={24} className="text-accent-blue" />
                </motion.div>
                <h3 className="text-white font-semibold text-lg mb-3">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
