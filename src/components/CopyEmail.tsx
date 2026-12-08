"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={`mailto:${email}`}
        className="text-2xl font-semibold tracking-tight text-fg underline decoration-line decoration-1 underline-offset-[6px] transition hover:text-accent hover:decoration-accent sm:text-4xl"
      >
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        className={`rounded-md border px-2.5 py-1 font-mono text-xs transition ${
          copied ? "border-accent/60 text-accent" : "border-line text-muted hover:border-accent/50 hover:text-accent"
        }`}
        aria-live="polite"
      >
        {copied ? "copied ✓" : "copy"}
      </button>
    </div>
  );
}
