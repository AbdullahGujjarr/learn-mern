import type { Block } from "@/lib/courses";
import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { AlertCircle, Info, Lightbulb, Sparkles, Terminal, FileCode, CheckCircle2 } from "lucide-react";

function CodeBlock({ code, filename, lang }: { code: string; filename?: string; lang: string }) {
  return (
    <div className="my-4 overflow-hidden rounded-xl border border-border/50 shadow-soft">
      {filename && (
        <div className="flex items-center gap-2 border-b border-white/10 bg-code-bg/90 px-4 py-2 font-mono text-xs text-code-fg/70">
          <FileCode className="h-3.5 w-3.5" />
          {filename}
          <span className="ml-auto uppercase tracking-widest text-[10px] text-code-fg/40">{lang}</span>
        </div>
      )}
      <pre className="overflow-x-auto bg-code-bg p-4 text-sm leading-relaxed text-code-fg">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function Callout({ tone, title, text }: { tone: string; title: string; text: string }) {
  const styles: Record<string, { bg: string; border: string; icon: ReactNode; label: string }> = {
    why: { bg: "bg-accent-soft", border: "border-accent/30", icon: <Sparkles className="h-5 w-5 text-accent" />, label: "Why did we do it this way?" },
    tip: { bg: "bg-primary-soft", border: "border-primary/30", icon: <Lightbulb className="h-5 w-5 text-primary" />, label: "Tip" },
    warning: { bg: "bg-warning/15", border: "border-warning/40", icon: <AlertCircle className="h-5 w-5 text-warning-foreground" />, label: "Watch out" },
    note: { bg: "bg-muted", border: "border-border", icon: <Info className="h-5 w-5 text-muted-foreground" />, label: "Note" },
  };
  const s = styles[tone] ?? styles.note;
  return (
    <div className={`my-5 rounded-2xl border ${s.border} ${s.bg} p-5`}>
      <div className="mb-1 flex items-center gap-2 text-sm font-semibold text-foreground">
        {s.icon}
        <span>{title || s.label}</span>
      </div>
      <p className="text-sm leading-relaxed text-foreground/85">{text}</p>
    </div>
  );
}

export function ChapterContent({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-1">
      {blocks.map((b, i) => {
        switch (b.kind) {
          case "prose":
            return <p key={i} className="my-3 text-[17px] leading-relaxed text-foreground/85">{b.text}</p>;
          case "heading":
            return b.level === 3
              ? <h3 key={i} className="mt-8 mb-2 text-xl">{b.text}</h3>
              : <h2 key={i} className="mt-10 mb-3 text-2xl">{b.text}</h2>;
          case "list":
            return b.ordered ? (
              <ol key={i} className="my-3 list-decimal space-y-1.5 pl-6 text-[17px] leading-relaxed text-foreground/85">
                {b.items.map((it, j) => <li key={j}>{it}</li>)}
              </ol>
            ) : (
              <ul key={i} className="my-3 list-disc space-y-1.5 pl-6 text-[17px] leading-relaxed text-foreground/85">
                {b.items.map((it, j) => <li key={j}>{it}</li>)}
              </ul>
            );
          case "callout":
            return <Callout key={i} tone={b.tone} title={b.title} text={b.text} />;
          case "code":
            return <CodeBlock key={i} code={b.code} filename={b.filename} lang={b.lang} />;
          case "command":
            return (
              <div key={i} className="my-4">
                <div className="flex items-center gap-2 rounded-t-xl border border-b-0 border-border/50 bg-muted px-4 py-2 text-xs font-medium text-muted-foreground">
                  <Terminal className="h-3.5 w-3.5" /> Terminal
                </div>
                <pre className="overflow-x-auto rounded-b-xl border border-border/50 bg-code-bg p-4 text-sm text-code-fg">
                  <code>{"$ " + b.shell}</code>
                </pre>
                <p className="mt-1.5 text-sm text-muted-foreground">{b.explain}</p>
              </div>
            );
          case "file":
            return (
              <Card key={i} className="my-6 overflow-hidden p-0 shadow-soft">
                <div className="border-b border-border/60 bg-secondary/70 p-5">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <FileCode className="h-4 w-4 text-primary" />
                    <span className="font-mono text-sm font-semibold text-foreground">{b.path}</span>
                  </div>
                  <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
                    <div><dt className="text-xs uppercase tracking-wide text-muted-foreground">Purpose</dt><dd className="text-foreground/85">{b.purpose}</dd></div>
                    <div><dt className="text-xs uppercase tracking-wide text-muted-foreground">Create it</dt><dd className="text-foreground/85">{b.when}</dd></div>
                    <div><dt className="text-xs uppercase tracking-wide text-muted-foreground">Connects to</dt><dd className="text-foreground/85">{b.connects}</dd></div>
                  </dl>
                </div>
                <div className="p-5">
                  <CodeBlock code={b.code} filename={b.path} lang={b.lang} />
                  <div className="mt-3 rounded-xl bg-muted/60 p-4">
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Line-by-line</p>
                    <p className="text-sm leading-relaxed text-foreground/85">{b.explanation}</p>
                  </div>
                </div>
              </Card>
            );
          case "summary":
            return (
              <div key={i} className="my-6 space-y-4">
                <div className="rounded-2xl border border-success/30 bg-success/10 p-5">
                  <h3 className="mb-2 flex items-center gap-2 text-lg"><CheckCircle2 className="h-5 w-5 text-success" />What you built</h3>
                  <ul className="ml-6 list-disc space-y-1 text-sm text-foreground/85">
                    {b.wins.map((w, j) => <li key={j}>{w}</li>)}
                  </ul>
                </div>
                <div className="rounded-2xl border border-border bg-card p-5">
                  <h3 className="mb-2 text-lg">If everything worked</h3>
                  <ul className="ml-6 list-disc space-y-1 text-sm text-foreground/85">
                    {b.expect.map((w, j) => <li key={j}>{w}</li>)}
                  </ul>
                </div>
                <div className="rounded-2xl border border-border bg-card p-5">
                  <h3 className="mb-3 text-lg">Common errors & fixes</h3>
                  <div className="space-y-3">
                    {b.errors.map((e, j) => (
                      <div key={j} className="rounded-xl border border-border/60 bg-background p-4">
                        <p className="font-medium text-foreground">{e.problem}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{e.fix}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
        }
      })}
    </div>
  );
}
