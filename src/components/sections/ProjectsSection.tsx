import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "../icons";
import Image from "next/image";
import { projects } from "@/data/projects";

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
        {projects.map((project) => {
          const projectImage = project.image ? (
            <div className="relative aspect-3/2 w-full overflow-hidden rounded-lg border border-border/60 bg-muted">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
          ) : null;

          return (
            <article
              key={project.title}
              className="group flex flex-col justify-between rounded-xl border border-border bg-card p-5 transition-colors hover:border-foreground/30"
            >
              <div className="space-y-3">
                {projectImage &&
                  (project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      {projectImage}
                    </a>
                  ) : (
                    projectImage
                  ))}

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
                    className="rounded-md bg-muted px-2 py-0.5 text-xs text-foreground/75"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default ProjectsSection;