export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

export const contactEmail = "mukul.soni0007@gmail.com";

export const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mukul-soni-b75b56a5/",
  },
  { label: "GitHub", href: "https://github.com/mukul6996" },
  { label: "Twitter", href: "https://x.com/Mukulso07599317" },
  { label: "Instagram", href: "https://www.instagram.com/iammukulsoni" },
] as const;

export const skills = [
  { name: "HTML", level: 90, color: "#E34F26" },
  { name: "CSS/SCSS", level: 90, color: "#1572B6" },
  { name: "JAVASCRIPT", level: 70, color: "#F7DF1E" },
  { name: "TYPESCRIPT", level: 50, color: "#3178C6" },
  { name: "React", level: 70, color: "#61DAFB" },
  { name: "React Native", level: 70, color: "#00D8FF" },
  { name: "Vue", level: 80, color: "#42B883" },
  { name: "Next.js", level: 60, color: "#ffffff" },
  { name: "Node.js", level: 60, color: "#339933" },
  { name: "MongoDB", level: 60, color: "#47A248" },
  { name: "Animation", level: 50, color: "#8B5CF6" },
] as const;

export interface Project {
  id: string;
  title: string;
  displayName: string;
  accent: string;
  category: string;
  liveUrl: string;
  image: string;
  year: string;
}

export const projects: Project[] = [
  {
    id: "monetizeiq",
    title: "Monetize IQ",
    displayName: "MONETIZE IQ",
    accent: "#e10700",
    category: "YouTube Analytics Platform · Mobile Application",
    liveUrl:
      "https://play.google.com/store/apps/details?id=com.inveroinfotech.monetizeiq&pcampaignid=web_share",
    image: "/images/project-monetizeIQ.png",
    year: "2026",
  },
  {
    id: "consumerReports",
    title: "Consumer Reports",
    displayName: "CONSUMER REPORTS",
    accent: "#00ae3d",
    category: "Website · Product Review Platform",
    liveUrl: "https://www.consumerreports.org",
    image: "/images/project-cr.png",
    year: "2026",
  },
  {
    id: "play",
    title: "Play",
    displayName: "PLAY",
    accent: "#ff4500",
    category: "Smart Wearables & Audio Commerce · Electronics E-Commerce",
    liveUrl: "https://theworldofplay.com",
    image: "/images/project-play.png",
    year: "2019",
  },
  {
    id: "hospitalPlus",
    title: "Hospital Plus",
    displayName: "HOSPITAL PLUS",
    accent: "#7c3aed",
    category: "Healthcare Operations Platform · Healthcare ERP System",
    liveUrl: "https://hospitalplus.store",
    image: "/images/project-hospital-plus.png",
    year: "2024",
  },
  {
    id: "adareManor",
    title: "Adare Manor",
    displayName: "ADARE MANOR",
    accent: "#4e3524",
    category: "Website · Hotel Booking System",
    liveUrl: "https://www.adaremanor.com",
    image: "/images/project-adare-manor.png",
    year: "2024",
  },
  {
    id: "curiousLifeCoffee",
    title: "Curious Life Coffee",
    displayName: "CURIOUS LIFE COFFEE",
    accent: "#c26d68",
    category: "Enterprise · Lifestyle Commerce Platform",
    liveUrl: "https://curiouslifecoffee.com",
    image: "/images/project-curious-life-coffee.png",
    year: "2015",
  }
];

export const experience = [
  {
    role: "Senior Frontend Developer",
    company: "Capital Numbers",
    period: "2020 — Present",
    description:
      "Engineering scalable enterprise applications with React and Vue.js, building reusable UI systems, integrating REST APIs, and delivering performant, user-focused digital experiences.",
    tech: ["React", "Vue", "JAVASCRIPT", "HTML", "SCSS"],
  },
  {
    role: "Frontend Developer",
    company: "Ebizneeds",
    period: "2018 — 2020",
    description:
      "Developed responsive web and mobile applications using React and React Native, collaborating across design and engineering teams to deliver intuitive, production-ready products.",
    tech: ["React", "React Native", "SCSS"],
  },
  {
    role: "UI Developer",
    company: "Planet Web Solution",
    period: "2016 — 2018",
    description:
      "Built pixel-perfect, responsive interfaces from design concepts, focusing on performance, maintainability, and seamless cross-browser experiences.",
    tech: ["HTML", "CSS", "JAVASCRIPT", "JQUERY"],
  },
  {
    role: "UI Developer",
    company: "Webaddict",
    period: "2015 — 2016",
    description:
      "Created responsive websites and interactive user interfaces, transforming visual designs into clean, standards-compliant frontend implementations.",
      tech: ["HTML", "CSS", "JAVASCRIPT", "JQUERY"],
  },
] as const;

export const testimonials = [
  {
    quote:
      "Consistently impressed by his Vue and CSS craft—complex requirements become clean, responsive UI. Thoughtful, collaborative, and a reliable teammate.",
    quoteFull:
      "I had the pleasure of working with Mukul and was consistently impressed by their front-end expertise. He has a deep understanding of Vue.js and an exceptional command of CSS, turning complex requirements into clean, responsive experiences. Beyond technical skills, he is thoughtful, collaborative, and an excellent reliable teammate.",
    author: "Dylan Wright",
    role: "Full Stack Developer",
    company: "Consumer Reports",
  },
  {
    quote:
      "Handled our website with skill and diplomacy—creative direction plus his input drove a measurable lift in click-throughs.",
    quoteFull:
      "Mukul is a joy to work with. He handled our website with aplomb and diligence, following creative direction while adding diplomatic, useful input. His work led to an increase in click-throughs. I recommend him for design and web work.",
    author: "Swapnil Chitranshee",
    role: "Vice President",
    company: "Swiss Re",
  },
  {
    quote:
      "A pleasure to work with—passionate, dependable, and assured on every website we shipped together.",
    quoteFull:
      "It's a pleasure to work with Mukul as he handled our websites with assurance. Working with him is a great pleasure because he is passionate about his work.",
    author: "Kunal Sharma",
    role: "Data Engineer",
    company: "LTIMindtree",
  },
] as const;
