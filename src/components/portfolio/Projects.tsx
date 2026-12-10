import { AnimatePresence, motion } from "framer-motion";
import { Activity, ChevronDown, ExternalLink, Flag, Layers, Radar } from "lucide-react";
import { useState } from "react";

import { projectCategories, projects, type Project } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";
import { GitHubIcon, Reveal, Section } from "./shared";

const icons: Record<Project["icon"], typeof Activity> = {
  activity: Activity,
  flag: Flag,
  layers: Layers,
  radar: Radar,
};

function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const Icon = icons[project.icon];
  const panelId = `features-${project.icon}`;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35 }}
      className="glass glass-hover group flex flex-col overflow-hidden rounded-2xl"
    >
      <div
        aria-hidden="true"
        className="relative flex h-44 items-center justify-center overflow-hidden bg-linear-to-br from-primary/50 via-surface to-background"
      >
        <div className="absolute inset-0 bg-grid opacity-80" />
        <div className="absolute size-40 rounded-full bg-highlight/25 blur-3xl transition-transform duration-500 group-hover:scale-150" />
        <Icon className="relative size-16 text-foreground transition-transform duration-500 group-hover:scale-110" strokeWidth={1.25} />
        <span className="absolute left-4 top-4 rounded-full border border-highlight/40 bg-background/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-highlight backdrop-blur-md">
          {project.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold leading-snug text-foreground">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technology stack">
          {project.tech.map((t) => (
            <li key={t} className="rounded-full bg-primary/25 px-3 py-1 text-xs font-medium text-foreground">
              {t}
            </li>
          ))}
        </ul>

        {project.features.length > 0 ? (
          <div className="mt-5">
            <button
              type="button"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpen((v) => !v)}
              className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-highlight hover:text-foreground"
            >
              {open ? "Hide features" : "View features"}
              <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} />
            </button>
            <AnimatePresence initial={false}>
              {open ? (
                <motion.ul
                  id={panelId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden text-sm text-muted-foreground"
                >
                  {project.features.map((f) => (
                    <li key={f} className="flex gap-3 pt-2">
                      <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-highlight" />
                      {f}
                    </li>
                  ))}
                </motion.ul>
              ) : null}
            </AnimatePresence>
          </div>
        ) : null}

        {project.repoUrl || project.demoUrl ? (
          <div className="mt-auto flex gap-4 pt-6 text-sm font-semibold">
            {project.repoUrl ? (
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-foreground hover:text-highlight">
                <GitHubIcon className="size-4" /> Code
              </a>
            ) : null}
            {project.demoUrl ? (
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-foreground hover:text-highlight">
                <ExternalLink className="size-4" /> Live demo
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<(typeof projectCategories)[number]>("All");
  const visible = projects.filter((p) => filter === "All" || p.category === filter);

  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Things I've been building"
      lead="Practical work across monitoring, security and full stack development."
    >
      <Reveal>
        <div role="group" aria-label="Filter projects by category" className="mb-8 flex flex-wrap gap-2">
          {projectCategories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              className={cn(
                "cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-all",
                filter === c
                  ? "border-transparent bg-gradient-primary text-primary-foreground shadow-glow"
                  : "border-border bg-surface/30 text-muted-foreground hover:border-highlight hover:text-foreground",
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </Reveal>
      <motion.div layout className="grid items-start gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
}
