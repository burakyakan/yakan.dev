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

export interface SkillItem {
  name: string;
  icon: (props: SVGProps<SVGSVGElement>) => JSX.Element;
  colorClass: string;
}

export const skills: SkillItem[] = [
  {
    name: "TypeScript",
    icon: TypeScriptIcon,
    colorClass:
      "text-[#3178C6]/85 border-[#3178C6]/18 bg-[#3178C6]/[0.04] hover:text-[#3178C6] hover:bg-[#3178C6]/10 hover:border-[#3178C6]/35",
  },
  {
    name: "JavaScript",
    icon: JavaScriptIcon,
    colorClass:
      "text-[#A16207]/85 border-[#EAB308]/20 bg-[#F7DF1E]/[0.06] hover:text-[#A16207] hover:bg-[#F7DF1E]/14 hover:border-[#EAB308]/40 dark:text-[#F7DF1E]/85 dark:hover:text-[#F7DF1E]",
  },
  {
    name: "React",
    icon: ReactIcon,
    colorClass:
      "text-[#0891B2]/85 border-[#61DAFB]/22 bg-[#61DAFB]/[0.05] hover:text-[#0891B2] hover:bg-[#61DAFB]/12 hover:border-[#61DAFB]/40 dark:text-[#61DAFB]/85 dark:hover:text-[#61DAFB]",
  },
  {
    name: "Next.js",
    icon: NextJsIcon,
    colorClass:
      "text-foreground/75 border-foreground/12 bg-foreground/[0.025] hover:text-foreground hover:bg-foreground/[0.06] hover:border-foreground/25",
  },
  {
    name: "Tailwind CSS",
    icon: TailwindIcon,
    colorClass:
      "text-[#06B6D4]/85 border-[#06B6D4]/18 bg-[#06B6D4]/[0.04] hover:text-[#06B6D4] hover:bg-[#06B6D4]/10 hover:border-[#06B6D4]/35",
  },
  {
    name: "shadcn/ui",
    icon: ShadcnIcon,
    colorClass:
      "text-foreground/75 border-foreground/12 bg-foreground/[0.025] hover:text-foreground hover:bg-foreground/[0.06] hover:border-foreground/25",
  },
  {
    name: "HTML",
    icon: HTML5Icon,
    colorClass:
      "text-[#E34F26]/85 border-[#E34F26]/18 bg-[#E34F26]/[0.04] hover:text-[#E34F26] hover:bg-[#E34F26]/10 hover:border-[#E34F26]/35",
  },
  {
    name: "CSS",
    icon: CSSIcon,
    colorClass:
      "text-[#1572B6]/85 border-[#1572B6]/18 bg-[#1572B6]/[0.04] hover:text-[#1572B6] hover:bg-[#1572B6]/10 hover:border-[#1572B6]/35",
  },
  {
    name: "Java",
    icon: JavaIcon,
    colorClass:
      "text-[#C26D00]/85 border-[#ED8B00]/18 bg-[#ED8B00]/[0.04] hover:text-[#C26D00] hover:bg-[#ED8B00]/10 hover:border-[#ED8B00]/35 dark:text-[#ED8B00]/85 dark:hover:text-[#ED8B00]",
  },
  {
    name: "C",
    icon: CIcon,
    colorClass:
      "text-[#5C6BC0]/85 border-[#A8B9CC]/25 bg-[#A8B9CC]/[0.06] hover:text-[#5C6BC0] hover:bg-[#A8B9CC]/14 hover:border-[#A8B9CC]/45 dark:text-[#A8B9CC]/85 dark:hover:text-[#A8B9CC]",
  },
  {
    name: "Git",
    icon: GitIcon,
    colorClass:
      "text-[#F05032]/85 border-[#F05032]/18 bg-[#F05032]/[0.04] hover:text-[#F05032] hover:bg-[#F05032]/10 hover:border-[#F05032]/35",
  },
  {
    name: "GitHub",
    icon: GitHubIcon,
    colorClass:
      "text-foreground/75 border-foreground/12 bg-foreground/[0.025] hover:text-foreground hover:bg-foreground/[0.06] hover:border-foreground/25",
  },
  {
    name: "Vercel",
    icon: VercelIcon,
    colorClass:
      "text-foreground/75 border-foreground/12 bg-foreground/[0.025] hover:text-foreground hover:bg-foreground/[0.06] hover:border-foreground/25",
  },
  {
    name: "Figma",
    icon: FigmaIcon,
    colorClass:
      "text-[#F24E1E]/85 border-[#F24E1E]/18 bg-[#F24E1E]/[0.04] hover:text-[#F24E1E] hover:bg-[#F24E1E]/10 hover:border-[#F24E1E]/35",
  },
  {
    name: "Photoshop",
    icon: PhotoshopIcon,
    colorClass:
      "text-[#31A8FF]/85 border-[#31A8FF]/18 bg-[#31A8FF]/[0.04] hover:text-[#31A8FF] hover:bg-[#31A8FF]/10 hover:border-[#31A8FF]/35",
  },
];