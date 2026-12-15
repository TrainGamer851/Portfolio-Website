export const profile = {
  name: "Glen Adrian Bautista",
  initials: "GAB",
  headline: "Computer Science & Applied Mathematics Student",
  email: "glenb8518@gmail.com",
  location: "Riverside, California",
  github: "https://github.com/TrainGamer851",
  linkedin: "https://www.linkedin.com/in/glen-adrian-bautista/",
};

export const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export const skills = [
  {
    title: "Software Development",
    description:
      "Building reliable applications through programming, debugging, testing, and collaborative development.",
    tools: ["Python", "C++", "Git", "GitHub", "pytest"],
  },
  {
    title: "Web Development",
    description:
      "Developing responsive interfaces and reusable components for modern web applications.",
    tools: [
      "React",
      "Next.js",
      "Node.js",
      "TypeScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "React Query",
    ],
  },
  {
    title: "Data Analytics & AI",
    description:
      "Working with datasets, extracting insights, and integrating language models into analytical applications.",
    tools: ["Python", "pandas", "NumPy", "SQL", "Gradio", "LLM integration"],
  },
  {
    title: "Robotics & Engineering",
    description:
      "Applying programming and problem-solving to competitive robotic systems.",
    tools: ["C++", "VEX Robotics", "PROS"],
  },
  {
    title: "Mathematics & STEM Education",
    description:
      "Helping students understand mathematical and computer science concepts through structured problem-solving.",
    tools: ["Applied mathematics", "Technical communication", "Tutoring"],
  },
];

export type Project = {
  title: string;
  category: string;
  description: string;
  contribution: string;
  tools: string[];
  link?: string;
};

export const projects: Project[] = [
  {
    title: "Data Analysis AI Agent",
    category: "AI & Software Development",
    description:
      "A Python application that answers natural-language questions about business datasets and produces analytical results and visualizations.",
    contribution:
      "Contributed to building and testing the data analysis agent, including support for language-model providers and analytical workflows.",
    tools: ["Python", "pandas", "Gradio", "LLMs", "pytest"],
    link: "https://github.com/TrainGamer851/Data-Analysis-AI-Agent",
  },
  {
    title: "ACM@UCR Portfolio Template",
    category: "Web Development",
    description:
      "A reusable portfolio website template developed collaboratively by a team of 12 student developers.",
    contribution:
      "Created the interactive Services and Skills accordion and collaborated with 11 other students using GitHub feature branches and pull requests.",
    tools: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Git",
      "GitHub",
      "React Query",
    ],
    link: "https://github.com/acm-ucr/portfolio-template",
  },
  {
    title: "charity: water Landing Page",
    category: "Web Development",
    description:
      "A branded landing page designed to promote charity: water's mission of providing clean and safe drinking water to communities worldwide.",
    contribution:
      "Developed the website using HTML and CSS, implemented the visual branding and page layout, and utilized GitHub Copilot to assist with development.",
    tools: ["HTML", "CSS", "GitHub Copilot", "GitHub", "Web Design"],
    link: "https://github.com/TrainGamer851/CR-02-charity-water-lp",
  },
  {
    title: "SoCal Alliance Website",
    category: "Web Development",
    description:
      "A website for the SoCal Alliance that promotes collegiate VEX U robotics, showcases the organization, and connects robotics teams across Southern California.",
    contribution:
      "Contributed to designing and developing responsive web components to support the organization's online presence.",
    tools: ["React", "TypeScript", "HTML", "CSS", "Git"],
    link: "https://github.com/socalAlliance/socalAllianceWebsite",
  },
  {
    title: "LaunchPad",
    category: "Software Engineering & AI",
    description:
      "A web-based platform designed to connect computer science students with businesses through paid technical projects, verified portfolios, and professional development opportunities.",
    contribution:
      "Collaborated on platform development and designed the frontend pages and the connecting integration code with the backend services and MongoDB Atlas database.",
    tools: [
      "Web Development",
      "System Design",
      "Artificial Intelligence",
      "Software Engineering",
      "GitHub",
    ],
    link: "https://github.com/mmart570/launchpad",
  },
];

export const experience = [
  {
    role: "Web Developer",
    organization: "ACM at UC Riverside",
    date: "Oct 2026 – Present",
    description:
      "Collaborate with student developers to build a reusable portfolio website template and develop responsive frontend components.",
  },
  {
    role: "Undergraduate Learning Assistant",
    organization: "University of California, Riverside",
    date: "Sep 2026 – Present",
    description:
      "Assist undergraduate students with assignments and foundational concepts in computer science courses.",
  },
  {
    role: "MATH 003 Lab Leader",
    organization: "University of California, Riverside",
    date: "Sep 2024 – Present",
    description:
      "Support students in developing mathematical foundations and preparing for higher-level mathematics courses.",
  },
  {
    role: "Global Career Accelerator – Coding for Data",
    organization: "The Global Career Accelerator",
    date: "Jun 2026 – Aug 2026",
    description:
      "Completed hands-on projects in data manipulation and querying using Python, pandas, NumPy, and SQL.",
  },
  {
    role: "Global Career Accelerator – Career Rotation",
    organization: "The Global Career Accelerator",
    date: "Jun 2025 – Aug 2025",
    description:
      "Completed interdisciplinary projects exploring professional skills and applications of artificial intelligence in the workplace.",
  },
];

export const education = [
  {
    degree: "B.S. Computer Science",
    date: "Sep 2023 – Jun 2027 (expected)",
  },
  {
    degree: "B.S. Applied Mathematics",
    date: "Jan 2026 – Jun 2027 (expected)",
  },
];

export const certifications = [
  "UX/UI & Prototyping Certification",
  "Querying Data Certification",
  "Python and Data Certification",
];

export const socials = [
  { name: "GitHub", href: profile.github },
  { name: "LinkedIn", href: profile.linkedin },
  { name: "Email", href: `mailto:${profile.email}` },
];
