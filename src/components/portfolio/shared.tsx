import { motion, useScroll, useSpring, useMotionValue } from "framer-motion";
import { Download } from "lucide-react";
import { useEffect, type ReactNode, type SVGProps } from "react";
import { toast } from "sonner";

import { profile } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow-strong focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring cursor-pointer disabled:opacity-60 disabled:pointer-events-none";
export const btnGhost =
  "inline-flex items-center justify-center gap-2 rounded-full border border-highlight/40 bg-surface/30 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-highlight hover:bg-surface/60 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring cursor-pointer";
export const iconBtn =
  "inline-flex size-11 items-center justify-center rounded-full border border-border bg-surface/30 text-muted-foreground backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-highlight hover:text-foreground hover:shadow-glow focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring";

export function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.1c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

export function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

export function SocialLinks({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Harish on GitHub"
        className={iconBtn}
      >
        <GitHubIcon className="size-5" />
      </a>
      <a
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Harish on LinkedIn"
        className={iconBtn}
      >
        <LinkedInIcon className="size-5" />
      </a>
    </div>
  );
}

export function ResumeButton({ className }: { className?: string }) {
  const classes = cn(btnPrimary, className);
  if (profile.resumeUrl) {
    return (
      <a href={profile.resumeUrl} download target="_blank" rel="noopener noreferrer" className={classes}>
        <Download className="size-4" /> Download Resume
      </a>
    );
  }
  return (
    <button
      type="button"
      className={classes}
      onClick={() => toast("Resume coming soon", { description: "It will be available to download here shortly." })}
    >
      <Download className="size-4" /> Download Resume
    </button>
  );
}

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12 max-w-2xl sm:mb-16">
          <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.3em] text-highlight">
            {eyebrow}
          </p>
          <h2 id={`${id}-title`} className="text-3xl font-bold tracking-tight text-gradient sm:text-5xl">
            {title}
          </h2>
          {lead ? <p className="mt-4 text-base leading-relaxed text-muted-foreground">{lead}</p> : null}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-60 h-0.5 origin-left bg-gradient-primary"
    />
  );
}

export function CursorGlow() {
  const x = useMotionValue(-600);
  const y = useMotionValue(-600);
  const sx = useSpring(x, { stiffness: 90, damping: 22 });
  const sy = useSpring(y, { stiffness: 90, damping: 22 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX - 250);
      y.set(e.clientY - 250);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-0 hidden size-[500px] rounded-full bg-primary/20 blur-[110px] md:block"
    />
  );
}

const PARTICLES = [
  [6, 18, 3, 0], [14, 62, 2, 1.4], [22, 34, 4, 2.8], [31, 78, 2, 0.6], [38, 12, 3, 3.5],
  [46, 52, 2, 1.9], [54, 26, 3, 4.2], [61, 70, 4, 0.3], [68, 40, 2, 2.2], [74, 14, 3, 5.1],
  [81, 58, 2, 1.1], [88, 30, 4, 3.0], [93, 76, 2, 4.6], [50, 88, 3, 2.5], [10, 90, 2, 5.6],
  [27, 8, 2, 6.2], [72, 90, 3, 1.7], [97, 10, 2, 3.8],
] as const;

export function Particles() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {PARTICLES.map(([left, top, size, delay]) => (
        <span
          key={`${left}-${top}`}
          className="absolute rounded-full bg-highlight animate-particle shadow-glow"
          style={{
            left: `${left}%`,
            top: `${top}%`,
            width: size,
            height: size,
            animationDelay: `${delay}s`,
          }}
        />
      ))}
    </div>
  );
}

export function Portrait({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <div className={cn("relative aspect-square", className)}>
      <div className="absolute -inset-6 rounded-full bg-primary/40 blur-3xl" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full animate-ring shadow-glow-strong"
        style={{
          background:
            "conic-gradient(from 0deg, var(--primary), var(--highlight), transparent 55%, var(--primary))",
        }}
      />
      <div className="absolute inset-[5px] overflow-hidden rounded-full bg-background">
        {profile.photoUrl ? (
          <img
            src={profile.photoUrl}
            alt={`Portrait of ${profile.name}`}
            width={480}
            height={480}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            className="size-full object-cover"
          />
        ) : (
          <div
            role="img"
            aria-label={`${profile.name} monogram`}
            className="@container flex size-full items-center justify-center bg-linear-to-br from-surface to-background"
          >
            <span className="font-display text-[34cqw] font-bold leading-none tracking-tighter text-gradient">
              {profile.initials}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
