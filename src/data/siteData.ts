// ============================================================
// SITE DATA - Edit this file to update your portfolio content
// All personal info, projects, skills, and links are here
// ============================================================

export const siteData = {
  // Personal Information
  personal: {
    name: "Motaz Darawsha",
    firstName: "Motaz",
    title: "Full Stack Developer",
    subtitle: "From Palestine",
    age: 16,
    location: "Palestine",
    bio: "A passionate 16-year-old developer from Palestine who loves building creative and impactful software. I specialize in crafting modern web applications and Discord bots with clean, efficient code.",
    tagline: "Building the future, one line of code at a time.",
    email: "motaz@example.com", // Update with your real email
    resumeUrl: "", // Add your resume URL if you have one
  },

  // Social Links
  socials: {
    github: "https://github.com/motaz-darawsha",
    linkedin: "", // Add your LinkedIn URL
    twitter: "", // Add your Twitter/X URL
    discord: "", // Add your Discord username
  },

  // Navigation Links
  navLinks: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],

  // Skills - grouped by category
  skills: [
    {
      category: "Frontend",
      icon: "monitor",
      items: ["React", "TypeScript", "HTML5", "CSS3", "Tailwind CSS"],
    },
    {
      category: "Backend",
      icon: "server",
      items: ["Node.js", "Python", "Express.js", "REST APIs"],
    },
    {
      category: "Tools & Platforms",
      icon: "wrench",
      items: ["Git", "GitHub", "VS Code", "Linux", "Docker"],
    },
    {
      category: "Other",
      icon: "sparkles",
      items: ["Discord.js", "Bot Development", "Problem Solving", "Team Work"],
    },
  ],

  // Projects
  projects: [
    {
      title: "Discord Radio",
      description:
        "A feature-rich Discord bot that streams radio stations directly into voice channels. Supports multiple stations, queue management, and seamless audio playback for Discord communities.",
      technologies: ["Node.js", "Discord.js", "Audio Streaming"],
      githubUrl: "https://github.com/motaz-darawsha/discord-radio",
      liveUrl: "",
      featured: true,
    },
    // Add more projects here following the same structure:
    // {
    //   title: "Project Name",
    //   description: "Project description...",
    //   technologies: ["Tech1", "Tech2"],
    //   githubUrl: "https://github.com/...",
    //   liveUrl: "https://...",
    //   featured: true,
    // },
  ],

  // Stats / achievements to display
  stats: [
    { label: "Projects Built", value: "5+" },
    { label: "GitHub Repos", value: "10+" },
    { label: "Technologies", value: "15+" },
    { label: "Years Coding", value: "3+" },
  ],

  // Footer
  footer: {
    text: "Designed & Built by Motaz Darawsha",
    year: new Date().getFullYear(),
  },
};

export type SiteData = typeof siteData;
