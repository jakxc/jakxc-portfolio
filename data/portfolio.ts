// Placeholder content — swap these values for your real portfolio data.
// This is the single source of truth consumed by every section component.

export const profile = {
  name: "Jakxc",
  role: "Software Developer",
  tagline: "“Yesterday is history, tomorrow is a mystery, but today is a gift. That is why it is called the present.” \n- Master Oogway",
  about:
    "I am a software engineer who loves seeing my code come to fruition in the form of a finished WORKING product. This passion for coding stems from my love for gaming which has been a part of my life since I was a child. I have been in the software development industry for many years now and have experience in both frontend and backend development. I am always looking to learn new technologies and improve my skills.",
  email: "jack.x.chen@outlook.com",
  resumeUrl: "https://drive.google.com/file/d/1-d9QnOI5oLSsP-bpvOt6F9Co8XvMYfTS/view?usp=sharing",
  socials: {
    github: "https://github.com/jakxc/",
    linkedin: "https://www.linkedin.com/in/jack-x-chen/",
  },
};

export const skills: { category: string; items: string[] }[] = [
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript", "Python"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "Redux"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "Firebase"],
  },
  {
    category: "Tools",
    items: ["Git", "Docker", "AWS", "Figma", "AI Tools (Claude)"],
  },
];

export type Project = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  href?: string;
  repoHref?: string;
  icon: string;
  order: number;
};

export type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
  order: number;
};
