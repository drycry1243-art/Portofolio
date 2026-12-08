import ScrollReveal from "./ScrollReveal";

// Editorial section: a sticky label rail on the left, content on the right.
export default function Section({
  id,
  index,
  label,
  title,
  children,
}: {
  id: string;
  index: string;
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-line/70 py-20 sm:py-24">
      <div className="grid gap-8 lg:grid-cols-[190px_1fr] lg:gap-12">
        <div>
          <div className="lg:sticky lg:top-24">
            <p className="font-mono text-xs text-muted">
              <span className="text-accent">{index}</span> {"//"} {label}
            </p>
          </div>
        </div>
        <ScrollReveal>
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-fg sm:text-4xl">{title}</h2>
          <div className="mt-10">{children}</div>
        </ScrollReveal>
      </div>
    </section>
  );
}
