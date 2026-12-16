import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "../icons";
import Image from "next/image";

interface Project {
  title: string;
  description: string;
  tech: string[];
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
}

const projects: Project[] = [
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

function ProjectsSection() {
  return (
    <section
      id="projects"
      className="scroll-mt-24 space-y-6 border-t border-border/60 pt-12"
    >
      <div className="space-y-1">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Projects
        </h2>
        <p className="text-base sm:text-lg text-muted-foreground">
          Selected web applications and software projects I&apos;ve built.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.title}
            className="group flex flex-col justify-between rounded-xl border border-border bg-card p-5 transition-colors hover:border-foreground/30"
          >
            <div className="space-y-3">

              {project.image && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <div className="relative aspect-3/2 w-full overflow-hidden rounded-lg border border-border/60 bg-muted">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                </a>
              )}

              <div className="flex items-start justify-between gap-2">
                <h3 className="font-medium tracking-tight text-foreground">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-muted-foreground"
                    >
                      {project.title}
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ) : (
                    project.title
                  )}
                </h3>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} GitHub Repository`}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <GitHubIcon className="h-6 w-6" />
                  </a>
                )}
              </div>

              <p className="text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-4">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground"
                >
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection