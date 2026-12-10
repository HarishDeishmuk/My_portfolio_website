import { motion } from "framer-motion";
import { Activity, Layers, LayoutDashboard, MonitorSmartphone, Server, ShieldCheck } from "lucide-react";

import { services } from "@/lib/portfolio-data";
import { Reveal, Section } from "./shared";

const icons = {
  layers: Layers,
  layout: LayoutDashboard,
  server: Server,
  devices: MonitorSmartphone,
  shield: ShieldCheck,
  activity: Activity,
} as const;

export function Services() {
  return (
    <Section
      id="services"
      eyebrow="Services"
      title="Where I can contribute"
      lead="Areas I'm interested in and building capability in — open to internships, collaborations and learning projects."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => {
          const Icon = icons[s.icon];
          return (
            <Reveal key={s.title} delay={(i % 3) * 0.08}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="glass glass-hover group h-full rounded-2xl p-6"
              >
                <span className="mb-5 inline-flex size-12 items-center justify-center rounded-xl bg-primary/30 text-highlight transition-all duration-300 group-hover:bg-gradient-primary group-hover:text-primary-foreground group-hover:shadow-glow">
                  <Icon className="size-6" />
                </span>
                <h3 className="text-lg font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
              </motion.article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
