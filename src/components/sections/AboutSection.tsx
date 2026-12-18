import type { JSX, SVGProps } from "react";
import {
  TypeScriptIcon,
  JavaScriptIcon,
  ReactIcon,
  NextJsIcon,
  TailwindIcon,
  ShadcnIcon,
  JavaIcon,
  CIcon,
  HTML5Icon,
  CSSIcon,
  GitIcon,
  GitHubIcon,
  VercelIcon,
  FigmaIcon,
  PhotoshopIcon,
} from "@/components/icons";
import { AboutTimeline } from "./AboutTimeline";

interface SkillItem {
  name: string;
  icon: (props: SVGProps<SVGSVGElement>) => JSX.Element;
  colorClass: string;
}

const skills: SkillItem[] = [
  {
    name: "TypeScript",
    icon: TypeScriptIcon,
    colorClass: "text-[#3178C6] border-[#3178C6]/35 bg-[#3178C6]/10",
  },
  {
    name: "JavaScript",
    icon: JavaScriptIcon,
    colorClass:
      "text-[#CA8A04] border-[#EAB308]/40 bg-[#F7DF1E]/15 dark:text-[#F7DF1E]",
  },
  {
    name: "React",
    icon: ReactIcon,
    colorClass:
      "text-[#0891B2] border-[#61DAFB]/40 bg-[#61DAFB]/10 dark:text-[#61DAFB]",
  },
  {
    name: "Next.js",
    icon: NextJsIcon,
    colorClass: "text-foreground border-foreground/30 bg-foreground/5",
  },
  {
    name: "Tailwind CSS",
    icon: TailwindIcon,
    colorClass: "text-[#06B6D4] border-[#06B6D4]/35 bg-[#06B6D4]/10",
  },
  {
    name: "shadcn/ui",
    icon: ShadcnIcon,
    colorClass: "text-foreground border-foreground/30 bg-foreground/5",
  },
  {
    name: "HTML",
    icon: HTML5Icon,
    colorClass: "text-[#E34F26] border-[#E34F26]/35 bg-[#E34F26]/10",
  },
  {
    name: "CSS",
    icon: CSSIcon,
    colorClass: "text-[#1572B6] border-[#1572B6]/35 bg-[#1572B6]/10",
  },
  {
    name: "Java",
    icon: JavaIcon,
    colorClass: "text-[#ED8B00] border-[#ED8B00]/35 bg-[#ED8B00]/10",
  },
  {
    name: "C",
    icon: CIcon,
    colorClass:
      "text-[#5C6BC0] border-[#A8B9CC]/45 bg-[#A8B9CC]/15 dark:text-[#A8B9CC]",
  },
  {
    name: "Git",
    icon: GitIcon,
    colorClass: "text-[#F05032] border-[#F05032]/35 bg-[#F05032]/10",
  },
  {
    name: "GitHub",
    icon: GitHubIcon,
    colorClass: "text-foreground border-foreground/30 bg-foreground/5",
  },
  {
    name: "Vercel",
    icon: VercelIcon,
    colorClass: "text-foreground border-foreground/30 bg-foreground/5",
  },
  {
    name: "Figma",
    icon: FigmaIcon,
    colorClass: "text-[#F24E1E] border-[#F24E1E]/35 bg-[#F24E1E]/10",
  },
  {
    name: "Photoshop",
    icon: PhotoshopIcon,
    colorClass: "text-[#31A8FF] border-[#31A8FF]/35 bg-[#31A8FF]/10",
  },
];

function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-24 space-y-6 border-t border-border/60 pt-12"
    >
      <div className="space-y-1">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          About
        </h2>
        <p className="text-base text-muted-foreground sm:text-lg">
          Background, experience, and how I build software.
        </p>
      </div>

      <div className="space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
        <p>
          I&apos;m a third-year Computer Engineering student at{" "}
          <span className="font-medium text-foreground">Yaşar University</span>{" "}
          in İzmir, Türkiye, focused on full-stack web development and product
          engineering. I learn best by building and deploying complete
          applications end-to-end—caring just as much about clean state
          management and underlying logic as I do about fast, uncluttered
          interfaces.
        </p>

        <p>
          Previously, I worked as a{" "}
          <span className="font-medium text-foreground">
            Frontend &amp; Software Developer Intern at Univenn
          </span>
          , where I built responsive React and TypeScript web applications and
          worked on mobile game level tooling. I also completed an{" "}
          <span className="font-medium text-foreground">
            Erasmus+ exchange semester in Bruges, Belgium
          </span>
          , studying Applied Computer Science in an international environment.
        </p>

        <p>
          Currently, I&apos;m strengthening my core computer science foundations
          in algorithms, data structures, and electronics while preparing for{" "}
          <span className="font-medium text-foreground">
            Summer 2027 software engineering internships
          </span>{" "}
          across Europe.
        </p>
      </div>

      <div className="mt-10">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
          Skills &amp; Technologies
        </h3>
        <div className="flex flex-wrap gap-2.5">
          {skills.map(({ name, icon: Icon, colorClass }) => (
            <span
              key={name}
              className={`inline-flex items-center gap-2 rounded-lg border px-3.25 py-1.75 text-sm font-medium ${colorClass}`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {name}
            </span>
          ))}
        </div>
      </div>

      <AboutTimeline />
    </section>
  );
}

export default AboutSection;