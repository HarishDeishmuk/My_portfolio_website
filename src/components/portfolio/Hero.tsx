import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { useEffect, useState } from "react";

import { identities, profile } from "@/lib/portfolio-data";
import { btnGhost, btnPrimary, Particles, Portrait, SocialLinks } from "./shared";

function TypedTagline() {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);
  const full = profile.tagline;

  useEffect(() => {
    if (reduce) {
      setCount(full.length);
      return;
    }
    const id = window.setInterval(() => {
      setCount((c) => {
        if (c >= full.length) {
          window.clearInterval(id);
          return c;
        }
        return c + 1;
      });
    }, 38);
    return () => window.clearInterval(id);
  }, [reduce, full]);

  return (
    <p className="relative mt-5 font-display text-lg font-medium text-highlight sm:text-xl">
      <span className="sr-only">{full}</span>
      {/* Invisible copy reserves the final height so the page does not jump while typing. */}
      <span aria-hidden="true" className="invisible">
        {full}
      </span>
      <span aria-hidden="true" className="absolute inset-0">
        {full.slice(0, count)}
        {count < full.length ? (
          <span className="ml-0.5 inline-block h-[1.1em] w-0.5 translate-y-1 bg-highlight animate-caret" />
        ) : null}
      </span>
    </p>
  );
}

const chipPositions = ["-left-4 top-8 sm:-left-10", "-right-2 top-1/2 sm:-right-12", "left-6 -bottom-3 sm:left-2"];

export function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-svh items-center overflow-hidden px-5 pb-16 pt-28 sm:px-8">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid" />
        <div className="absolute -left-40 top-10 size-[520px] rounded-full bg-primary/30 blur-[140px]" />
        <div className="absolute -right-40 bottom-0 size-[480px] rounded-full bg-highlight/20 blur-[150px]" />
      </div>
      <Particles />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-highlight/30 bg-surface/40 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-md">
            <span className="size-2 rounded-full bg-highlight shadow-glow" />
            B.Tech CSE (Cybersecurity) · SRM IST Trichy
          </p>
          <h1 className="mt-6 text-5xl font-bold uppercase leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
            <span className="block text-foreground">Harish</span>
            <span className="block text-gradient">Deishmuk</span>
          </h1>
          <TypedTagline />
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {profile.intro}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#projects" className={btnPrimary}>
              Explore My Work <ArrowRight className="size-4" />
            </a>
            <a href="#contact" className={btnGhost}>
              <Mail className="size-4" /> Contact Me
            </a>
            <SocialLinks className="sm:ml-2" />
          </div>
        </motion.div>

        <motion.div
          className="relative mx-auto w-64 sm:w-80 lg:w-full lg:max-w-sm"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <Portrait priority />
          {identities.map((label, i) => (
            <motion.span
              key={label}
              className={`glass absolute rounded-full px-4 py-2 text-xs font-semibold text-foreground shadow-glow ${chipPositions[i] ?? ""}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + i * 0.15, duration: 0.5 }}
            >
              {label}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
