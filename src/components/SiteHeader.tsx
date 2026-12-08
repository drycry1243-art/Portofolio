"use client";

import { useEffect, useState } from "react";
import { OPEN_EVENT } from "./CommandMenu";

export default function SiteHeader({ nav }: { nav: { id: string; label: string }[] }) {
  const [active, setActive] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      setScrolled(window.scrollY > 8);

      // The active section is the last one whose top has passed 35% of the viewport.
      const line = window.innerHeight * 0.35;
      let current: string | null = null;
      for (const n of nav) {
        const el = document.getElementById(n.id);
        if (el && el.getBoundingClientRect().top <= line) current = n.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [nav]);

  return (
    <header
      className={`sticky top-0 z-30 transition-colors duration-300 ${
        scrolled ? "border-b border-line/70 bg-bg/80 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <a href="#top" className="group flex items-center gap-2.5 font-mono text-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/60 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          <span className="font-semibold text-fg transition group-hover:text-accent">jovan_dave</span>
        </a>

        <ul className="hidden items-center gap-0.5 font-mono text-[13px] md:flex">
          {nav.map((n, i) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                className={`relative rounded px-2.5 py-1.5 transition ${
                  active === n.id ? "text-accent" : "text-muted hover:text-fg"
                }`}
              >
                <span className="mr-1 text-[10px] text-muted/60">{String(i + 1).padStart(2, "0")}</span>
                {n.label}
                <span
                  className={`absolute inset-x-2.5 -bottom-[15px] h-px bg-accent transition-opacity ${
                    active === n.id ? "opacity-100" : "opacity-0"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
          className="flex items-center gap-2 rounded-md border border-line px-2.5 py-1.5 font-mono text-xs text-muted transition hover:border-accent/50 hover:text-accent"
          aria-label="Open command menu"
        >
          <span className="hidden sm:inline">menu</span>
          <kbd className="rounded border border-line bg-panel px-1 text-[10px]">⌘K</kbd>
        </button>
      </nav>
      <div
        className="absolute bottom-0 left-0 h-px bg-accent/80 shadow-[0_0_8px_rgb(0_212_255/0.8)]"
        style={{ width: `${progress * 100}%` }}
        aria-hidden="true"
      />
    </header>
  );
}
