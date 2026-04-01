import { motion } from 'framer-motion';
import { ExternalLink, Github, Folder } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'A modern, full-featured e-commerce solution with real-time inventory, Stripe payments, and an admin dashboard built with Next.js and PostgreSQL.',
    tags: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL'],
    github: 'https://github.com',
    live: 'https://example.com',
    gradient: 'from-blue-500/20 to-cyan-500/20',
  },
  {
    title: 'AI Chat Application',
    description: 'Real-time chat application powered by OpenAI with streaming responses, conversation history, and a beautiful glassmorphism UI.',
    tags: ['React', 'OpenAI', 'WebSocket', 'Tailwind'],
    github: 'https://github.com',
    live: 'https://example.com',
    gradient: 'from-purple-500/20 to-pink-500/20',
  },
  {
    title: 'Project Management Tool',
    description: 'A collaborative project management dashboard with drag-and-drop boards, real-time updates, and team analytics.',
    tags: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
    github: 'https://github.com',
    live: 'https://example.com',
    gradient: 'from-green-500/20 to-emerald-500/20',
  },
  {
    title: 'Portfolio Generator',
    description: 'Dynamic portfolio builder that creates stunning personal websites from simple configuration files with customizable themes.',
    tags: ['TypeScript', 'Vite', 'Framer Motion', 'MDX'],
    github: 'https://github.com',
    live: 'https://example.com',
    gradient: 'from-orange-500/20 to-yellow-500/20',
  },
  {
    title: 'Weather Dashboard',
    description: 'Beautiful weather application with 7-day forecasts, interactive maps, severe weather alerts, and location-based services.',
    tags: ['React', 'D3.js', 'REST API', 'Geolocation'],
    github: 'https://github.com',
    live: 'https://example.com',
    gradient: 'from-cyan-500/20 to-blue-500/20',
  },
  {
    title: 'Social Media Analytics',
    description: 'Comprehensive analytics dashboard for social media accounts with real-time metrics, growth tracking, and engagement insights.',
    tags: ['Next.js', 'Chart.js', 'Python', 'FastAPI'],
    github: 'https://github.com',
    live: 'https://example.com',
    gradient: 'from-pink-500/20 to-rose-500/20',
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

export default function Projects() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="projects" className="relative py-24 sm:py-32 px-4 sm:px-6">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent-cyan/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-pink/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative" ref={ref}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
        >
          <motion.div variants={itemVariants} className="text-center mb-16 sm:mb-20">
            <span className="text-accent-cyan text-sm font-medium tracking-wider uppercase mb-3 block">
              Projects
            </span>
            <h2 className="section-heading text-white mb-6">
              Featured Work
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
              A selection of projects that showcase my skills in building
              modern, performant, and beautifully designed applications.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {projects.map((project, i) => (
              <motion.div
                key={project.title}
                variants={itemVariants}
                custom={i}
                className="glass-card glass-card-hover glow-border overflow-hidden group"
              >
                {/* Gradient header */}
                <div className={`h-2 bg-gradient-to-r ${project.gradient}`} />

                <div className="p-6 sm:p-7">
                  {/* Icon + links */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 rounded-lg bg-white/5">
                      <Folder size={20} className="text-gray-400 group-hover:text-accent-blue transition-colors duration-300" />
                    </div>
                    <div className="flex items-center gap-3">
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-500 hover:text-white transition-colors duration-300"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        aria-label="View source"
                      >
                        <Github size={18} />
                      </motion.a>
                      <motion.a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-500 hover:text-white transition-colors duration-300"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        aria-label="View live"
                      >
                        <ExternalLink size={18} />
                      </motion.a>
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-white font-semibold text-lg mb-3 group-hover:text-accent-blue transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-white/5 text-xs text-gray-400 font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
