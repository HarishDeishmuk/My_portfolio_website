import { Compass, GraduationCap, Rocket, Sparkles } from "lucide-react";

import { about, profile } from "@/lib/portfolio-data";
import { Portrait, Reveal, Section } from "./shared";

export function About() {
  const cards = [
    {
      icon: GraduationCap,
      title: "Education",
      body: (
        <>
          <p className="font-medium text-foreground">{about.education.degree}</p>
          <p>{about.education.specialization}</p>
          <p>{about.education.school}</p>
          <p className="mt-1 text-highlight">{about.education.year}</p>
        </>
      ),
    },
    {
      icon: Sparkles,
      title: "Professional interests",
      body: (
        <ul className="flex flex-wrap gap-2">
          {about.interests.map((i) => (
            <li key={i} className="rounded-full border border-border bg-primary/15 px-3 py-1 text-xs text-foreground">
              {i}
            </li>
          ))}
        </ul>
      ),
    },
    { icon: Compass, title: "Learning journey", body: <p>{about.journey}</p> },
    { icon: Rocket, title: "Career aspirations", body: <p>{about.aspiration}</p> },
  ];

  return (
    <Section id="about" eyebrow="About me" title="Curious, hands-on and security-minded">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal className="flex flex-col items-center gap-8 lg:items-start">
          <Portrait className="w-52 sm:w-64" />
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">{profile.bio}</p>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <article className="glass glass-hover h-full rounded-2xl p-6">
                <div className="mb-4 inline-flex size-11 items-center justify-center rounded-xl bg-primary/30 text-highlight">
                  <c.icon className="size-5" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{c.title}</h3>
                <div className="space-y-0.5 text-sm leading-relaxed text-muted-foreground">{c.body}</div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
