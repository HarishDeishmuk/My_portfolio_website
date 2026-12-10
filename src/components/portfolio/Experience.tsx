import { motion } from "framer-motion";
import { CalendarDays } from "lucide-react";

import { experiences } from "@/lib/portfolio-data";
import { Section } from "./shared";

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Internships and community work">
      <ol className="relative mx-auto max-w-3xl">
        <motion.span
          aria-hidden="true"
          className="absolute bottom-0 left-5 top-0 w-px origin-top bg-linear-to-b from-highlight via-primary to-transparent"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
        {experiences.map((exp, i) => (
          <motion.li
            key={exp.company}
            className="relative pb-8 pl-16 last:pb-0"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
          >
            <span
              aria-hidden="true"
              className="absolute left-0 top-5 flex size-10 items-center justify-center rounded-full border border-highlight/50 bg-background font-display text-sm font-bold text-highlight shadow-glow"
            >
              {exp.company.charAt(0)}
            </span>
            <article className="glass glass-hover rounded-2xl p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold text-foreground">{exp.company}</h3>
                  <p className="mt-1 text-sm font-medium text-highlight">{exp.role}</p>
                </div>
                {exp.status ? (
                  <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-highlight/40 bg-primary/20 px-3 py-1 text-xs font-semibold text-foreground">
                    <span className="size-1.5 rounded-full bg-highlight" /> {exp.status}
                  </span>
                ) : null}
              </div>
              {exp.joined ? (
                <p className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground">
                  <CalendarDays className="size-4 text-highlight" /> Joined {exp.joined}
                </p>
              ) : null}
              {exp.responsibilities.length > 0 ? (
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  {exp.responsibilities.map((r) => (
                    <li key={r} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-highlight" />
                      {r}
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
}
