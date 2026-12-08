"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export type Command = {
  id: string;
  label: string;
  hint: string;
  group: "sections" | "links" | "actions";
  href?: string;
  copy?: string;
};

export const OPEN_EVENT = "open-command-menu";

export default function CommandMenu({ commands }: { commands: Command[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [flash, setFlash] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => `${c.label} ${c.hint} ${c.group}`.toLowerCase().includes(q));
  }, [commands, query]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing =
        e.target instanceof HTMLElement &&
        (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.isContentEditable);
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      input.current?.focus();
    }
    if (!open && d.open) d.close();
  }, [open]);

  const run = async (c: Command) => {
    if (c.copy) {
      try {
        await navigator.clipboard.writeText(c.copy);
        setFlash(`copied ${c.copy}`);
      } catch {
        setFlash("copy blocked by the browser");
      }
      setTimeout(() => setFlash(null), 1600);
      return;
    }
    close();
    if (!c.href) return;
    if (c.href.startsWith("#")) {
      document.querySelector(c.href)?.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", c.href);
    } else {
      window.open(c.href, "_blank", "noopener,noreferrer");
    }
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (results.length ? (a + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (results.length ? (a - 1 + results.length) % results.length : 0));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      run(results[active]);
    }
  };

  return (
    <dialog
      ref={dialog}
      onClose={close}
      onClick={(e) => e.target === e.currentTarget && close()}
      aria-label="Command menu"
      className="cmdk mx-auto mt-[14vh] w-[min(560px,calc(100vw-2rem))] overflow-hidden rounded-xl border border-line bg-panel p-0 text-fg shadow-[0_30px_120px_-20px_rgb(0_0_0/0.9)] backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      <div className="flex items-center gap-3 border-b border-line px-4">
        <span className="font-mono text-sm text-accent">➜</span>
        <input
          ref={input}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onInputKey}
          placeholder="jump to a section, open a link…"
          aria-label="Search commands"
          className="h-12 flex-1 bg-transparent font-mono text-sm text-fg outline-none placeholder:text-muted/70"
        />
        <button
          type="button"
          onClick={close}
          className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted transition hover:text-fg"
        >
          esc
        </button>
      </div>

      <ul className="max-h-[50vh] overflow-y-auto p-2" role="listbox">
        {results.length === 0 && (
          <li className="px-3 py-6 text-center font-mono text-xs text-muted">no match for “{query}”</li>
        )}
        {results.map((c, i) => {
          const header = i === 0 || results[i - 1].group !== c.group;
          return (
            <li key={c.id} role="option" aria-selected={i === active}>
              {header && (
                <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted/70">
                  {c.group}
                </p>
              )}
              <button
                type="button"
                onMouseEnter={() => setActive(i)}
                onClick={() => run(c)}
                className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm transition ${
                  i === active ? "bg-accent/10 text-accent" : "text-fg/85"
                }`}
              >
                <span>{c.label}</span>
                <span className="font-mono text-[11px] text-muted">{c.hint}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="flex items-center justify-between border-t border-line px-4 py-2 font-mono text-[10px] text-muted">
        <span>↑↓ navigate · ↵ select</span>
        <span className={flash ? "text-accent" : ""}>{flash ?? "/ or ⌘K anywhere"}</span>
      </div>
    </dialog>
  );
}
