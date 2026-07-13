import { createFileRoute, Link } from "@tanstack/react-router";
import { courses } from "@/lib/courses";
import { useAllProgress } from "@/lib/progress";
import { useAuth } from "@/lib/auth-context";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, Clock, Layers } from "lucide-react";

export const Route = createFileRoute("/courses/")({
  head: () => ({
    meta: [
      { title: "Courses — BuilderPath" },
      { name: "description", content: "Complete, real-world coding courses. Follow along in your own editor and build production-ready apps." },
    ],
  }),
  component: CoursesList,
});

function CoursesList() {
  const { user } = useAuth();
  const { data: progress } = useAllProgress();

  return (
    <div className="mx-auto max-w-5xl px-6 py-14">
      <header className="mb-10">
        <p className="text-sm font-medium uppercase tracking-widest text-accent">Course catalog</p>
        <h1 className="mt-2 text-4xl">Build real apps, from scratch.</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Each course is a complete project. Chapters unlock in order so you never skip a foundational step.
        </p>
      </header>

      <div className="grid gap-6">
        {courses.map((c) => {
          const done = progress?.[c.id]?.size ?? 0;
          const total = c.chapters.length;
          const pct = total ? Math.round((done / total) * 100) : 0;
          return (
            <Link
              key={c.id}
              to="/courses/$courseId"
              params={{ courseId: c.slug }}
              className="group rounded-2xl border border-border bg-card p-6 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="mb-2 flex items-center gap-2 text-xs">
                    <span className="rounded-full bg-primary-soft px-2.5 py-0.5 font-medium text-primary">{c.level}</span>
                    <span className="text-muted-foreground"><Clock className="mr-1 inline h-3 w-3" />{c.hours} hours</span>
                    <span className="text-muted-foreground"><Layers className="mr-1 inline h-3 w-3" />{total} chapters</span>
                  </div>
                  <h2 className="text-2xl">{c.title}</h2>
                  <p className="mt-2 max-w-2xl text-muted-foreground">{c.tagline}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {c.stack.map((s) => (
                      <span key={s} className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground">{s}</span>
                    ))}
                  </div>
                </div>
                <div className="w-full md:w-56">
                  {user ? (
                    <>
                      <div className="mb-1.5 flex items-baseline justify-between text-xs text-muted-foreground">
                        <span>{done} / {total} complete</span>
                        <span className="font-semibold text-foreground">{pct}%</span>
                      </div>
                      <Progress value={pct} className="h-2" />
                    </>
                  ) : (
                    <p className="text-xs text-muted-foreground">Sign in to track your progress.</p>
                  )}
                  <div className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    {done > 0 ? "Continue" : "Start course"} <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
