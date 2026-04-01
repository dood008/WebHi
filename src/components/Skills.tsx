import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface Skill {
  name: string;
  level: number;
  color: string;
}

const skillCategories = [
  {
    title: 'Frontend',
    skills: [
      { name: 'React / Next.js', level: 95, color: '#60a5fa' },
      { name: 'TypeScript', level: 90, color: '#3b82f6' },
      { name: 'Tailwind CSS', level: 92, color: '#06b6d4' },
      { name: 'Framer Motion', level: 85, color: '#a78bfa' },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', level: 88, color: '#4ade80' },
      { name: 'Python / Django', level: 82, color: '#fbbf24' },
      { name: 'PostgreSQL', level: 80, color: '#60a5fa' },
      { name: 'REST / GraphQL', level: 86, color: '#f472b6' },
    ],
  },
  {
    title: 'Tools & Other',
    skills: [
      { name: 'Git & CI/CD', level: 90, color: '#f97316' },
      { name: 'Docker', level: 78, color: '#22d3ee' },
      { name: 'AWS / Cloud', level: 75, color: '#fbbf24' },
      { name: 'Figma / Design', level: 80, color: '#f472b6' },
    ],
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

function SkillBar({ skill, delay }: { skill: Skill; delay: number }) {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.3 });

  return (
    <div ref={ref} className="mb-4 last:mb-0">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm text-gray-300 font-medium">{skill.name}</span>
        <span className="text-xs text-gray-500">{skill.level}%</span>
      </div>
      <div className="h-2 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${skill.color}80, ${skill.color})` }}
          initial={{ width: 0 }}
          animate={isVisible ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 0.8, delay: delay * 0.1, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="skills" className="relative py-24 sm:py-32 px-4 sm:px-6">
      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-purple/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative" ref={ref}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
        >
          <motion.div variants={itemVariants} className="text-center mb-16 sm:mb-20">
            <span className="text-accent-purple text-sm font-medium tracking-wider uppercase mb-3 block">
              Skills
            </span>
            <h2 className="section-heading text-white mb-6">
              Technical Expertise
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
              A comprehensive toolkit built over years of professional experience,
              continuously evolving with the latest technologies.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {skillCategories.map((category, catIndex) => (
              <motion.div
                key={category.title}
                variants={itemVariants}
                custom={catIndex}
                className="glass-card p-6 sm:p-8"
              >
                <h3 className="text-white font-semibold text-lg mb-6 flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{
                      background: category.skills[0].color,
                      boxShadow: `0 0 8px ${category.skills[0].color}50`,
                    }}
                  />
                  {category.title}
                </h3>
                {category.skills.map((skill, skillIndex) => (
                  <SkillBar
                    key={skill.name}
                    skill={skill}
                    delay={catIndex * 4 + skillIndex}
                  />
                ))}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
