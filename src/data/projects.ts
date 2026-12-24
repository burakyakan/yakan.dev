export interface Project {
  title: string;
  description: string;
  tech: string[];
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
}

export const projects: Project[] = [
  {
    title: "Personal Portfolio",
    description:
      "Yes, this website itself! A minimalist developer portfolio with dark/light mode, technical SEO, security headers, and privacy-friendly analytics.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    image: "/projects/yakan.dev.png",
    liveUrl: "https://yakan.dev",
    githubUrl: "https://github.com/burakyakan/yakan.dev",
  },
  {
    title: "Kanban Board",
    description:
      "Responsive drag-and-drop Kanban-style task management board with persistent local storage and smooth task reordering across columns.",
    tech: ["React", "TypeScript", "Tailwind CSS", "shadcn/ui", "dnd-kit"],
    image: "/projects/kanban.png",
    liveUrl: "https://kanban.yakan.dev",
    githubUrl: "https://github.com/burakyakan/kanban-board",
  },
  {
    title: "E-Commerce Storefront",
    description:
      "Interactive storefront featuring client-side routing, multi-attribute filtering, global search, and dynamic product pages.",
    tech: ["React", "JavaScript", "React Router", "Context API"],
    image: "/projects/ecommerce.png",
    liveUrl: "https://biraziburada.yakan.dev",
    githubUrl: "https://github.com/burakyakan/ecommerce-storefront",
  },
  {
    title: "Typing Speed Test",
    description:
      "Minimalist, responsive typing test web app that measures typing speed and accuracy with detailed WPM results, dark/light themes, and cross-device support.",
    tech: ["JavaScript", "HTML", "CSS"],
    image: "/projects/typingtest.png",
    liveUrl: "https://typingtest.yakan.dev",
    githubUrl: "https://github.com/burakyakan/typing-test",
  },
  {
    title: "Currency Converter",
    description:
      "Multi-language currency converter delivering real-time exchange rates across 15 major currencies via the Frankfurter API.",
    tech: ["JavaScript", "HTML", "CSS", "Frankfurter API"],
    image: "/projects/currency.png",
    liveUrl: "https://currency.yakan.dev",
    githubUrl: "https://github.com/burakyakan/currency-converter",
  },
  {
    title: "Weather Forecast App",
    description:
      "Real-time weather forecast app powered by the Open-Meteo API, featuring instant updates and persistent storage for recent city searches.",
    tech: ["JavaScript", "HTML", "CSS", "Open-Meteo API"],
    image: "/projects/weather.png",
    liveUrl: "https://weather.yakan.dev",
    githubUrl: "https://github.com/burakyakan/weather-app",
  },
  {
    title: "CityLink Transit System",
    description:
      "Desktop public transportation management app with separate passenger and admin interfaces and file-based persistence.",
    tech: ["Java", "Swing"],
    image: "/projects/citylink.png",
    githubUrl: "https://github.com/burakyakan/citylink",
  },
];