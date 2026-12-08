"use client";

import { useEffect, useRef, useState } from "react";
import { arsenal, cases, certification, profile } from "@/data/profile";

type Entry = { cmd: string; out: React.ReactNode[] };

// Played once on load, then the prompt becomes a real input.
const BOOT: { cmd: string; out: string[] }[] = [
  { cmd: "whoami", out: ["jovan_dave · aspiring junior cybersecurity practitioner @ BINUS"] },
  { cmd: "cat certs.txt", out: ["[+] CRTA  Certified Red Team Analyst  (CyberWarfare Labs)"] },
  { cmd: "ls ./case-files", out: [cases.map((c) => slug(c.title) + "/").join("  ")] },
  { cmd: "echo $STATUS", out: ["open to internships & collaboration · Soli Deo Gloria"] },
];

const SECTIONS = ["about", "experience", "cases", "arsenal", "certs", "contact"];
const COMMANDS = ["help", "whoami", "about", "ls", "open", "cat", "skills", "contact", "cd", "clear", "history", "sudo"];

const TYPE_MS = 38;
const PAUSE_MS = 380;

function slug(title: string) {
  return title.split(",")[0].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export const OPEN_CASE_EVENT = "open-case-file";

export default function HeroTerminal() {
  const [booted, setBooted] = useState(0);
  const [chars, setChars] = useState(0);
  const [log, setLog] = useState<Entry[]>([]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const input = useRef<HTMLInputElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const ready = booted >= BOOT.length;

  // Boot typing animation.
  useEffect(() => {
    if (ready) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cmd = BOOT[booted].cmd;
    const t = reduced
      ? setTimeout(() => setBooted(BOOT.length), 0)
      : chars < cmd.length
        ? setTimeout(() => setChars((c) => c + 1), TYPE_MS)
        : setTimeout(() => {
            setBooted((d) => d + 1);
            setChars(0);
          }, PAUSE_MS);
    return () => clearTimeout(t);
  }, [booted, chars, ready]);

  useEffect(() => {
    const b = body.current;
    if (b) b.scrollTop = b.scrollHeight;
  }, [log, booted]);

  const run = (raw: string): React.ReactNode[] | "clear" => {
    const [cmd, ...args] = raw.trim().split(/\s+/);
    const arg = args.join(" ").toLowerCase();
    switch ((cmd ?? "").toLowerCase()) {
      case "":
        return [];
      case "help":
        return [
          "available commands:",
          <Cols key="h" rows={[
            ["whoami", "who is this"],
            ["about", "the short version"],
            ["ls", "list case files"],
            ["open <n>", "open case file n (1–" + cases.length + ")"],
            ["cat crta", "certification details"],
            ["skills", "the arsenal"],
            ["contact", "how to reach me"],
            ["cd <section>", SECTIONS.join(" | ")],
            ["clear", "wipe the screen"],
          ]} />,
          <span key="t" className="text-muted">tip: tab completes, ↑/↓ walks history</span>,
        ];
      case "whoami":
        return [`${profile.name} · ${profile.role}`, `${profile.education.program} @ ${profile.education.school}`];
      case "about":
        return [profile.about[0]];
      case "ls":
        return cases.map((c, i) => (
          <span key={c.id}>
            <span className="text-muted">{i + 1}.</span> <span className="text-accent">{slug(c.title)}/</span>{" "}
            <span className="text-muted">· {c.type}</span>
          </span>
        ));
      case "open": {
        const n = Number(arg);
        const c = Number.isInteger(n) ? cases[n - 1] : cases.find((x) => slug(x.title).startsWith(arg));
        if (!c) return [`open: no case file "${arg}". try ls`];
        window.dispatchEvent(new CustomEvent(OPEN_CASE_EVENT, { detail: c.id }));
        return [`opening ${c.id.toLowerCase()}.report …`];
      }
      case "cat":
        if (arg.includes("crta") || arg.includes("cert"))
          return [
            `${certification.name} · ${certification.issuer}`,
            `issued ${certification.issued} · id ${certification.credentialId}`,
            ...certification.covers.map((c) => `  [+] ${c}`),
          ];
        return [`cat: ${arg || "?"}: try "cat crta"`];
      case "skills":
        return arsenal.map((a) => (
          <span key={a.group}>
            <span className="text-accent">{a.group.toLowerCase()}</span>
            <span className="text-muted"> → </span>
            {a.items.join(", ")}
          </span>
        ));
      case "contact":
        return [
          <Cols key="c" rows={[
            ["email", profile.email],
            ["linkedin", "in/jovan-dave"],
            ["github", "drycry1243-art"],
          ]} />,
        ];
      case "cd": {
        const target = arg.replace(/^[./~]+/, "").replace("case-files", "cases");
        if (!SECTIONS.includes(target)) return [`cd: no such section: ${arg || "?"}`];
        document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
        return [];
      }
      case "history":
        return history.map((h, i) => `${String(i + 1).padStart(3)}  ${h}`);
      case "sudo":
        return [<span key="s" className="text-red">jovan is not in the sudoers file. This incident will be reported.</span>];
      case "rm":
        return ["nice try."];
      case "exit":
        return ["there is no escape. try contact instead."];
      case "clear":
        return "clear";
      default:
        return [`command not found: ${cmd}. type help`];
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = value;
    setValue("");
    setCursor(-1);
    if (raw.trim()) setHistory((h) => [...h, raw.trim()]);
    const out = run(raw);
    if (out === "clear") setLog([]);
    else setLog((l) => [...l, { cmd: raw, out }]);
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp" && history.length) {
      e.preventDefault();
      const next = cursor < 0 ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(next);
      setValue(history[next]);
    } else if (e.key === "ArrowDown" && cursor >= 0) {
      e.preventDefault();
      const next = cursor + 1;
      if (next >= history.length) {
        setCursor(-1);
        setValue("");
      } else {
        setCursor(next);
        setValue(history[next]);
      }
    } else if (e.key === "Tab") {
      const parts = value.split(" ");
      const pool = parts.length > 1 ? (parts[0] === "cd" ? SECTIONS : parts[0] === "cat" ? ["crta"] : []) : COMMANDS;
      const last = parts[parts.length - 1];
      const hit = pool.find((p) => p.startsWith(last) && last);
      if (hit) {
        e.preventDefault();
        parts[parts.length - 1] = hit;
        setValue(parts.join(" ") + (parts.length === 1 ? " " : ""));
      }
    }
  };

  return (
    <div
      onClick={() => ready && input.current?.focus({ preventScroll: true })}
      className="scanlines relative cursor-text overflow-hidden rounded-xl border border-line bg-panel/90 shadow-[0_0_80px_-20px_rgb(0_212_255/0.25)] backdrop-blur"
    >
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-red/80" />
        <span className="h-3 w-3 rounded-full bg-amber/80" />
        <span className="h-3 w-3 rounded-full bg-accent/80" />
        <span className="ml-3 font-mono text-xs text-muted">jovan@kali: ~</span>
        <span
          className={`ml-auto font-mono text-[11px] transition-opacity duration-500 ${ready ? "text-accent opacity-100" : "opacity-0"}`}
        >
          interactive · type help
        </span>
      </div>
      <div ref={body} className="h-[300px] space-y-3 overflow-y-auto p-5 font-mono text-[13px] leading-relaxed sm:text-sm">
        {BOOT.slice(0, booted).map((l) => (
          <div key={l.cmd}>
            <Prompt>{l.cmd}</Prompt>
            {l.out.map((o) => (
              <p key={o} className="text-fg/80">
                {o}
              </p>
            ))}
          </div>
        ))}
        {log.map((l, i) => (
          <div key={i}>
            <Prompt>{l.cmd}</Prompt>
            {l.out.map((o, j) => (
              <div key={j} className="whitespace-pre-wrap break-words text-fg/80">
                {o}
              </div>
            ))}
          </div>
        ))}
        {!ready ? (
          <Prompt>
            {BOOT[booted].cmd.slice(0, chars)}
            <span className="cursor text-accent">▋</span>
          </Prompt>
        ) : (
          <form onSubmit={submit} className="flex items-center gap-2">
            <span className="shrink-0">
              <span className="text-accent">➜</span> <span className="text-amber">~</span>
            </span>
            <input
              ref={input}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKey}
              placeholder="type help and press enter"
              aria-label="Terminal input"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              className="min-w-0 flex-1 bg-transparent text-fg caret-accent outline-none placeholder:text-muted/50"
            />
          </form>
        )}
      </div>
    </div>
  );
}

function Prompt({ children }: { children: React.ReactNode }) {
  return (
    <p className="break-all">
      <span className="text-accent">➜</span> <span className="text-amber">~</span>{" "}
      <span className="text-fg">{children}</span>
    </p>
  );
}

function Cols({ rows }: { rows: [string, string][] }) {
  return (
    <span className="grid grid-cols-[minmax(0,9rem)_1fr] gap-x-4">
      {rows.map(([a, b]) => (
        <span key={a} className="contents">
          <span className="text-accent">{a}</span>
          <span className="text-fg/70">{b}</span>
        </span>
      ))}
    </span>
  );
}
