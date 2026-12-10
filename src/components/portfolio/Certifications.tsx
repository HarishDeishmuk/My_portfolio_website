import { Award, Building2, CalendarDays, MapPin } from "lucide-react";

import { certifications } from "@/lib/portfolio-data";
import { Reveal, Section } from "./shared";

export function Certifications() {
  return (
    <Section id="certifications" eyebrow="Certifications" title="Workshops and certificates">
      <div className="grid gap-5 md:grid-cols-3">
        {certifications.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.08}>
            <article className="glass glass-hover relative h-full overflow-hidden rounded-2xl p-6">
              <div aria-hidden="true" className="absolute -right-10 -top-10 size-32 rounded-full bg-primary/30 blur-2xl" />
              <div className="relative">
                <div className="mb-5 flex items-center justify-between gap-3">
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow">
                    <Award className="size-6" />
                  </span>
                  <span className="rounded-full border border-highlight/40 px-3 py-1 text-right text-[11px] font-semibold uppercase tracking-wider text-highlight">
                    {c.kind}
                  </span>
                </div>
                <h3 className="text-lg font-semibold leading-snug text-foreground">{c.title}</h3>
                <dl className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                  <div className="flex gap-3">
                    <dt><Building2 className="mt-0.5 size-4 text-highlight" aria-label="Issued by" /></dt>
                    <dd>{c.issuer}</dd>
                  </div>
                  {c.detail ? (
                    <div className="flex gap-3">
                      <dt><MapPin className="mt-0.5 size-4 text-highlight" aria-label="Event" /></dt>
                      <dd>{c.detail}</dd>
                    </div>
                  ) : null}
                  <div className="flex gap-3">
                    <dt><CalendarDays className="mt-0.5 size-4 text-highlight" aria-label="Date" /></dt>
                    <dd>{c.date}</dd>
                  </div>
                </dl>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
