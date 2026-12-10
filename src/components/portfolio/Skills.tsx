import { motion } from "framer-motion";
import { Cloud, Code, LayoutDashboard, Server, ShieldCheck, Users } from "lucide-react";

import { skillGroups, type SkillGroup } from "@/lib/portfolio-data";
import { Reveal, Section } from "./shared";

const icons: Record<SkillGroup["icon"], typeof Code> = {
  code: Code,
  layout: LayoutDashboard,
  server: Server,
  cloud: Cloud,
  shield: ShieldCheck,
  users: Users,
};

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Technical skills"
      title="A toolkit across the stack"
      lead="From interfaces and servers to pipelines and packet captures."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = icons[group.icon];
          return (
            <Reveal key={group.title} delay={(i % 3) * 0.08}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="glass glass-hover group h-full rounded-2xl p-6"
              >
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/30 text-highlight transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="truncate text-lg font-semibold text-foreground">{group.title}</h3>
                  </div>
                  {group.level ? (
                    <span className="shrink-0 rounded-full border border-highlight/40 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-highlight">
                      {group.level}
                    </span>
                  ) : null}
                </div>

                {group.level ? (
                  <ul className="space-y-4">
                    {group.skills.map((skill, j) => (
                      <li key={skill}>
                        <div className="mb-1.5 flex justify-between text-sm">
                          <span className="font-medium text-foreground">{skill}</span>
                          <span className="text-muted-foreground">{group.level}</span>
                        </div>
                        <div
                          role="progressbar"
                          aria-label={`${skill}: ${group.level}`}
                          aria-valuetext={group.level ?? undefined}
                          className="h-1.5 overflow-hidden rounded-full bg-background/70"
                        >
                          <motion.div
                            className="h-full rounded-full bg-gradient-primary shadow-glow"
                            initial={{ width: 0 }}
                            whileInView={{ width: "60%" }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.2 + j * 0.1, ease: "easeOut" }}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ul className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-border bg-background/40 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-highlight hover:text-foreground"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                )}
              </motion.article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
