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
      "Yes, this website is also a project of mine!",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    image: "/projects/yakan.dev.png",
    liveUrl: "https://yakan.dev",
    githubUrl: "https://github.com/burakyakan/yakan.dev",
  },
  {
    title: "Kanban Board",
    description:
      "Responsive drag-and-drop task management board with persistent local storage and smooth column reordering.",
    tech: ["React", "TypeScript", "Tailwind CSS", "shadcn/ui", "dnd-kit"],
    image: "/projects/kanban.png",
    liveUrl: "https://kanban.yakan.dev",
    githubUrl: "https://github.com/burakyakan/kanban-board",
  },
  {
    title: "E-Commerce Storefront",
    description:
      "Interactive storefront featuring client-side routing, multi-attribute filtering, global search, and dynamic product pages.",
    tech: ["React", "TypeScript", "React Router", "Context API", "Tailwind CSS"],
    image: "/projects/ecommerce.png",
    liveUrl: "https://biraziburada.yakan.dev",
    githubUrl: "https://github.com/burakyakan/react-ecommerce-app",
  },
  {
    title: "Weather Forecast App",
    description:
      "City-search weather application displaying current conditions and multi-day forecasts powered by Open-Meteo APIs.",
    tech: ["JavaScript", "TypeScript", "Open-Meteo API", "CSS"],
    image: "/projects/weather.png",
    liveUrl: "https://weather.yakan.dev",
    githubUrl: "https://github.com/burakyakan/weather-app",
  },
  {
    title: "Currency Converter",
    description:
      "Multi-language real-time currency conversion web app integrated with the Frankfurter exchange rate API.",
    tech: ["JavaScript", "Frankfurter API", "HTML", "CSS"],
    image: "/projects/currency.png",
    liveUrl: "https://currency.yakan.dev",
    githubUrl: "https://github.com/burakyakan/currency-converter",
  },
  {
    title: "Typing Speed Test",
    description:
      "Minimalist typing test web app that calculates final WPM and accuracy results upon test completion.",
    tech: ["JavaScript", "HTML", "CSS"],
    image: "/projects/typingtest.png",
    liveUrl: "https://typingtest.yakan.dev",
    githubUrl: "https://github.com/burakyakan/typing-test",
  },
  {
    title: "CityLink Transit System",
    description:
      "Desktop public transportation management app with separate passenger and admin interfaces and file-based persistence.",
    tech: ["Java", "Java Swing", "OOP", "UML"],
    githubUrl: "https://github.com/burakyakan/citylink",
  },
];