import Image from "next/image";
import CaseFiles from "@/components/CaseFiles";
import CommandMenu, { type Command } from "@/components/CommandMenu";
import CopyEmail from "@/components/CopyEmail";
import HeroTerminal from "@/components/HeroTerminal";
import Section from "@/components/SectionHeading";
import SiteHeader from "@/components/SiteHeader";
import { arsenal, cases, certification, experience, profile } from "@/data/profile";

const NAV = [
  { id: "about", label: "about" },
  { id: "experience", label: "experience" },
  { id: "cases", label: "case-files" },
  { id: "arsenal", label: "arsenal" },
  { id: "certs", label: "certs" },
  { id: "contact", label: "contact" },
];

const COMMANDS: Command[] = [
  ...NAV.map((n, i) => ({
    id: `go-${n.id}`,
    label: n.label.replace("-", " "),
    hint: String(i + 1).padStart(2, "0"),
    group: "sections" as const,
    href: `#${n.id}`,
  })),
  { id: "verify", label: "Verify CRTA credential", hint: "cyberwarfare.live ↗", group: "links", href: certification.verifyUrl },
  { id: "linkedin", label: "LinkedIn", hint: "in/jovan-dave ↗", group: "links", href: profile.linkedin },
  { id: "github", label: "GitHub", hint: "drycry1243-art ↗", group: "links", href: profile.github },
  { id: "copy", label: "Copy email address", hint: profile.email, group: "actions", copy: profile.email },
  { id: "mail", label: "Write me an email", hint: "mailto ↗", group: "actions", href: `mailto:${profile.email}` },
];

const FACTS = [
  { k: "studying", v: profile.education.program, sub: `${profile.education.school} · ${profile.education.period.replace(/Aug /g, "")}` },
  { k: "certified", v: "CRTA", sub: `${certification.issuer} · 2026` },
  { k: "practising on", v: "Hack The Box · picoCTF", sub: "home labs, writeups, case files" },
  { k: "based in", v: "Jakarta, Indonesia", sub: "West Jakarta" },
];

export default function Home() {
  return (
    <>
      <div
        aria-hidden="true"
        className="grid-bg pointer-events-none absolute inset-x-0 top-0 -z-10 h-[1000px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-200px] -z-10 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-accent/[0.07] blur-[120px]"
      />
      <SiteHeader nav={NAV} />
      <CommandMenu commands={COMMANDS} />

      <main id="top" className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Hero */}
        <section className="grid items-center gap-10 pb-16 pt-10 sm:pt-16 lg:grid-cols-[1.25fr_1fr] lg:gap-6 lg:pb-20">
          <div className="order-2 lg:order-1">
            <p className="hero-in font-mono text-xs text-muted" style={{ animationDelay: "0ms" }}>
              <span className="text-accent">PORT 443/tcp open</span> · service: red-team · host: jovan.dave
            </p>
            <h1
              className="hero-in mt-5 text-[clamp(3rem,9vw,6.25rem)] font-bold leading-[0.92] tracking-[-0.04em] text-fg"
              style={{ animationDelay: "80ms" }}
            >
              Jovan
              <br />
              Dave<span className="text-accent">.</span>
            </h1>
            <p className="hero-in mt-5 font-mono text-sm text-accent" style={{ animationDelay: "160ms" }}>
              {profile.role.toLowerCase()}
            </p>
            <p
              className="hero-in mt-5 max-w-lg text-lg leading-relaxed text-fg/70"
              style={{ animationDelay: "240ms" }}
            >
              {profile.tagline}
            </p>
            <div className="hero-in mt-8 flex flex-wrap items-center gap-3" style={{ animationDelay: "320ms" }}>
              <a
                href="#cases"
                className="group rounded-md bg-accent px-5 py-2.5 font-mono text-sm font-semibold text-bg transition hover:shadow-[0_0_30px_-4px_rgb(0_212_255/0.7)]"
              >
                open case files <span className="inline-block transition group-hover:translate-x-0.5">→</span>
              </a>
              <a
                href={certification.verifyUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-md border border-line px-5 py-2.5 font-mono text-sm text-fg transition hover:border-accent hover:text-accent"
              >
                verify CRTA ↗
              </a>
              <span className="hidden font-mono text-xs text-muted sm:inline">
                or press <kbd className="rounded border border-line px-1">/</kbd>
              </span>
            </div>
          </div>
          <Portrait />
        </section>

        {/* Quick facts */}
        <dl className="grid grid-cols-2 border-y border-line/70 lg:grid-cols-4">
          {FACTS.map((f, i) => (
            <div
              key={f.k}
              className={`py-5 pr-4 ${i % 2 === 1 ? "pl-4 border-l border-line/70" : ""} ${
                i >= 2 ? "border-t border-line/70 lg:border-t-0" : ""
              } ${i === 2 ? "lg:border-l lg:pl-4" : ""}`}
            >
              <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{f.k}</dt>
              <dd className="mt-2 font-semibold text-fg">{f.v}</dd>
              <dd className="mt-0.5 text-xs text-muted">{f.sub}</dd>
            </div>
          ))}
        </dl>

        {/* Terminal */}
        <div className="py-16">
          <p className="mb-4 font-mono text-xs text-muted">
            <span className="text-accent">00</span> {"//"} shell <span className="text-muted/60">· it&apos;s real, click and type</span>
          </p>
          <HeroTerminal />
        </div>

        <Section id="about" index="01" label="about" title="Curious about how things break, and how to fix them.">
          <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-fg/75">
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="mt-10 grid max-w-2xl gap-x-8 gap-y-5 sm:grid-cols-2">
            <Fact k="education">
              {profile.education.school}
              <span className="block text-sm text-muted">
                {profile.education.program} · {profile.education.campus} · GPA {profile.education.gpa}
              </span>
            </Fact>
            <Fact k="languages">
              {profile.languages.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </Fact>
          </dl>
        </Section>

        <Section id="experience" index="02" label="experience" title="Where I've put in the hours.">
          <ol className="relative">
            {experience.map((e) => (
              <TimelineItem key={e.org} period={e.period} title={e.role} org={e.org}>
                <ul className="mt-3 space-y-1.5 text-[15px] text-fg/75">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <span className="mt-[9px] h-px w-3 shrink-0 bg-muted/60" />
                      {p}
                    </li>
                  ))}
                </ul>
                {e.experienceGained && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {e.experienceGained.map((g) => (
                      <span key={g} className="rounded border border-line px-2 py-1 font-mono text-[11px] text-muted">
                        {g}
                      </span>
                    ))}
                  </div>
                )}
              </TimelineItem>
            ))}
            <TimelineItem
              period={profile.education.period}
              title={profile.education.program}
              org={`${profile.education.school}, ${profile.education.campus}`}
            >
              <p className="mt-3 text-[15px] text-fg/75">
                Cybersecurity degree, GPA {profile.education.gpa}. Coursework sits alongside home labs, Hack The Box
                and picoCTF.
              </p>
            </TimelineItem>
          </ol>
        </Section>

        <Section id="cases" index="03" label="case-files" title="Work, written up like a report.">
          <p className="-mt-4 mb-8 font-mono text-xs text-muted">click a file to open the full report</p>
          <CaseFiles cases={cases} />
        </Section>

        <Section id="arsenal" index="04" label="arsenal" title="Tools I reach for.">
          <div className="divide-y divide-line/70 border-y border-line/70">
            {arsenal.map((a) => (
              <div key={a.group} className="group grid gap-2 py-4 sm:grid-cols-[200px_1fr] sm:gap-6">
                <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted transition group-hover:text-accent sm:pt-0.5">
                  {a.group}
                </p>
                <ul className="flex flex-wrap gap-x-1 gap-y-1 text-[15px] text-fg/85">
                  {a.items.map((i, idx) => (
                    <li key={i}>
                      {i}
                      {idx < a.items.length - 1 && <span className="ml-1 text-muted/50">/</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="certs" index="05" label="certs" title="Certified to break in.">
          <div className="relative overflow-hidden rounded-xl border border-line bg-panel">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
            <div className="flex items-center justify-between border-b border-line px-6 py-3 font-mono text-[11px] text-muted">
              <span>
                <span className="text-accent">●</span> credential verified
              </span>
              <span>issued {certification.issued}</span>
            </div>
            <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-[1fr_1.1fr]">
              <div>
                <p className="font-mono text-xs text-muted">{certification.issuer}</p>
                <h3 className="mt-2 text-2xl font-semibold leading-tight text-fg sm:text-3xl">{certification.name}</h3>
                <p className="mt-4 break-all font-mono text-[11px] text-muted">id: {certification.credentialId}</p>
                <a
                  href={certification.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-block rounded-md border border-accent/50 px-4 py-2 font-mono text-sm text-accent transition hover:bg-accent hover:text-bg"
                >
                  verify credential ↗
                </a>
              </div>
              <ul className="space-y-2.5 self-center">
                {certification.covers.map((c) => (
                  <li key={c} className="flex gap-3 text-sm text-fg/80">
                    <span className="font-mono text-accent">✓</span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section id="contact" index="06" label="contact" title="Open to internships, and to anyone who wants to talk security.">
          <CopyEmail email={profile.email} />
          <ul className="mt-10 grid max-w-2xl gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
            <ContactLink label="linkedin" value="in/jovan-dave" href={profile.linkedin} />
            <ContactLink label="github" value="drycry1243-art" href={profile.github} />
            <li className="bg-bg px-4 py-3">
              <p className="font-mono text-[11px] text-muted">location</p>
              <p className="mt-0.5 text-sm text-fg/85">West Jakarta, ID</p>
            </li>
          </ul>
        </Section>
      </main>

      <footer className="mx-auto flex max-w-5xl flex-col gap-2 border-t border-line/70 px-5 py-8 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name} · <span className="italic text-muted/70">Soli Deo Gloria</span>
        </p>
        <p>
          press <kbd className="rounded border border-line px-1">/</kbd> to navigate · hack responsibly
        </p>
      </footer>
    </>
  );
}

function Portrait() {
  return (
    <div className="hero-in relative order-1 mx-auto w-full max-w-[240px] sm:max-w-xs lg:order-2 lg:max-w-none" style={{ animationDelay: "120ms" }}>
      <div className="absolute inset-x-[10%] bottom-0 top-[14%] rounded-t-full bg-[radial-gradient(circle_at_50%_35%,rgb(0_212_255/0.22),transparent_65%)]" />
      <div className="absolute inset-x-[10%] bottom-0 top-[14%] rounded-t-full border border-accent/15" />
      <span className="absolute left-[2%] top-[10%] h-6 w-6 border-l border-t border-accent/60" />
      <span className="absolute right-[2%] top-[10%] h-6 w-6 border-r border-t border-accent/60" />

      <div className="float relative">
        <Image
          src="/jovan.webp"
          alt={`Portrait of ${profile.name}`}
          width={900}
          height={1618}
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1024px) 420px, 320px"
          className="relative mx-auto h-auto max-h-[340px] w-auto sm:max-h-[460px] lg:max-h-[560px] [mask-image:linear-gradient(to_bottom,black_72%,transparent)]"
        />
      </div>

      <div className="absolute bottom-4 left-1/2 w-max -translate-x-1/2 rounded-md border border-line bg-bg/85 px-3 py-1.5 font-mono text-[11px] text-fg/80 backdrop-blur">
        <span className="text-accent">●</span> available for internships
      </div>
    </div>
  );
}

function Fact({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <div className="border-l border-line pl-4">
      <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{k}</dt>
      <dd className="mt-1.5 text-fg/90">{children}</dd>
    </div>
  );
}

function TimelineItem({
  period,
  title,
  org,
  children,
}: {
  period: string;
  title: string;
  org: string;
  children: React.ReactNode;
}) {
  return (
    <li className="group relative grid gap-1 pb-10 pl-6 last:pb-0 sm:grid-cols-[150px_1fr] sm:gap-6 sm:pl-0">
      <span className="absolute bottom-0 left-0 top-2 w-px bg-line group-last:hidden sm:left-[171px]" />
      <span className="absolute left-[-3.5px] top-1.5 h-2 w-2 rounded-full border border-accent bg-bg transition group-hover:bg-accent sm:left-[167.5px]" />
      <p className="font-mono text-xs text-muted sm:pt-1">{period}</p>
      <div className="sm:pl-6">
        <h3 className="text-lg font-semibold text-fg">{title}</h3>
        <p className="text-sm text-accent/90">{org}</p>
        {children}
      </div>
    </li>
  );
}

function ContactLink({ label, value, href }: { label: string; value: string; href: string }) {
  return (
    <li className="bg-bg">
      <a href={href} target="_blank" rel="noreferrer" className="group block px-4 py-3 transition hover:bg-panel">
        <p className="font-mono text-[11px] text-muted">{label}</p>
        <p className="mt-0.5 flex items-center justify-between text-sm text-fg/85 transition group-hover:text-accent">
          {value} <span className="text-muted transition group-hover:translate-x-0.5 group-hover:text-accent">↗</span>
        </p>
      </a>
    </li>
  );
}
