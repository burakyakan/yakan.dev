import { skills } from "@/data/skills";
import { AboutTimeline } from "./AboutTimeline";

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
          in İzmir, Türkiye, currently focused on frontend development while
          working toward full-stack and product engineering. I love getting
          creative and building clean, intuitive experiences. I also love being
          a part of international environments and enjoy approaching my work
          with a global perspective.
        </p>

        <p>
          Previously, I worked as a{" "}
          <span className="font-medium text-foreground">
            Software Developer Intern at Univenn
          </span>
          , where I built responsive React and TypeScript web applications.
          I also completed an{" "}
          <span className="font-medium text-foreground">
            Erasmus+ exchange semester at Hogeschool West-Vlaanderen (HOWEST) in Bruges, Belgium
          </span>
          , studying Applied Computer Science in an international environment
          and connecting with people from Mexico to the Philippines.
        </p>

        <p>
          Currently, I&apos;m strengthening my core computer science foundations
          in algorithms, data structures, and electronics while preparing for{" "}
          <span className="font-medium text-foreground">
            Summer 2027 software engineering internships
          </span>{" "}
          across Europe.
        </p>

        <p>
          Outside of coding, I'm a big football fan, I enjoy playing video games, 
          and I've recently gotten into running. I also love learning languages, traveling, and 
          meeting new people from different parts of the world.
        </p>
      </div>

      <div className="my-12">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
          Skills &amp; Technologies
        </h3>
        <div className="flex flex-wrap gap-2.5">
          {skills.map(({ name, icon: Icon, colorClass }) => (
            <span
              key={name}
              className={`inline-flex items-center gap-2 rounded-lg border px-3.25 py-1.75 text-sm font-medium transition-colors duration-200 ${colorClass}`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {name}
            </span>
          ))}
        </div>
      </div>

      <div className="my-12">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
          Languages
        </h3>
        <div className="flex flex-wrap gap-2.5">
          <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-muted/40 px-3.25 py-1.75 text-sm font-medium transition-colors duration-200 hover:bg-muted/70">
            <span className="text-foreground">Turkish</span>
            <span className="font-normal text-muted-foreground">Native</span>
          </span>
          <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-muted/40 px-3.25 py-1.75 text-sm font-medium transition-colors duration-200 hover:bg-muted/70">
            <span className="text-foreground">English</span>
            <span className="font-normal text-muted-foreground">Advanced (C1)</span>
          </span>
          <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-muted/40 px-3.25 py-1.75 text-sm font-medium transition-colors duration-200 hover:bg-muted/70">
            <span className="text-foreground">Spanish</span>
            <span className="font-normal text-muted-foreground">Pre-Intermediate (A2/B1)</span>
          </span>
        </div>
      </div>

      <AboutTimeline />

    </section>
  );
}

export default AboutSection;