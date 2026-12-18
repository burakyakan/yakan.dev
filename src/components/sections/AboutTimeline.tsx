import { experienceItems, educationItems } from "@/data/timeline"
import type { TimelineItem } from "@/data/timeline" 

function TimelineList({ items }: { items: TimelineItem[] }) {
  return (
    <div className="relative space-y-6 border-l border-border pl-6">
      {items.map((item) => (
        <div key={`${item.title}-${item.date}`} className="relative">
          <span
            className={`absolute -left-[24.5px] top-1.25 h-2.5 w-2.5 -translate-x-1/2 rounded-full ring-4 ring-background ${
              item.current
                ? "bg-foreground"
                : "bg-zinc-300 dark:bg-zinc-700"
            }`}
          />
          
          <div className="flex flex-col gap-0.5">
            <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
              <h4 className="text-sm font-medium text-foreground">
                {item.title}
              </h4>
              <span className="shrink-0 text-xs text-muted-foreground">
                {item.date}
              </span>
            </div>

            <p className="text-sm text-muted-foreground">
              {item.url ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
                >
                  {item.organization}
                </a>
              ) : (
                item.organization
              )}
              {item.location && ` · ${item.location}`}
            </p>

            {item.description && (
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground/90">
                {item.description}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export function AboutTimeline() {
  return (
    <div className="mt-10 grid gap-10 md:grid-cols-2">
      <div>
        <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
          Experience
        </h3>
        <TimelineList items={experienceItems} />
      </div>

      <div>
        <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
          Education
        </h3>
        <TimelineList items={educationItems} />
      </div>
    </div>
  );
}