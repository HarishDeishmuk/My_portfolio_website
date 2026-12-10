import { ArrowUp } from "lucide-react";

import { profile } from "@/lib/portfolio-data";
import { SocialLinks } from "./shared";

export function Footer() {
  return (
    <footer className="relative border-t border-border px-5 py-12 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center">
        <p className="font-display text-2xl font-semibold text-gradient sm:text-3xl">
          Better Skills → Bigger Dreams
        </p>
        <SocialLinks />
        <p className="text-sm text-muted-foreground">Designed &amp; Built by {profile.name}</p>
        <p className="text-xs text-muted-foreground/70">
          © 2026 {profile.name}. All rights reserved.
        </p>
        <a
          href="#home"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/30 px-5 py-2.5 text-sm font-medium text-foreground transition-all hover:-translate-y-0.5 hover:border-highlight hover:shadow-glow"
        >
          <ArrowUp className="size-4" /> Back to Top
        </a>
      </div>
    </footer>
  );
}
