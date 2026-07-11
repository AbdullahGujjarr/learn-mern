import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getCourse, type Course } from "@/lib/courses";
import { useCourseProgress } from "@/lib/progress";
import { useAuth } from "@/lib/auth-context";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, Lock, PlayCircle, ArrowRight, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/courses/$courseId")({
  loader: ({ params }) => {
    const course = getCourse(params.courseId);
    if (!course) throw notFound();
    return { course };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.course.title} — BuilderPath` },
          { name: "description", content: loaderData.course.tagline },
        ]
      : [{ title: "Course not found" }, { name: "robots", content: "noindex" }],
  }),
  component: CourseDetail,
});

function CourseDetail() {
  const { course } = Route.useLoaderData() as { course: Course };
  const { user } = useAuth();
  const { data: done } = useCourseProgress(course.id);
  const completedSet = done ?? new Set<string>();

  const firstIncomplete = course.chapters.find((c) => !completedSet.has(c.id)) ?? course.chapters[0];

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <Link to="/courses" className="mb-6 inline-block text-sm text-muted-foreground hover:text-foreground">
        ← All courses
      </Link>

      <header className="rounded-3xl border border-border bg-card p-8 shadow-soft">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-primary-soft px-2.5 py-0.5 font-medium text-primary">{course.level}</span>
          <span className="text-muted-foreground"><Clock className="mr-1 inline h-3 w-3" />{course.hours} hours</span>
        </div>
        <h1 className="text-4xl">{course.title}</h1>
        <p className="mt-3 text-lg text-muted-foreground">{course.tagline}</p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">You'll learn to</p>
            <ul className="space-y-1.5 text-sm text-foreground/85">
              {course.outcomes.map((o) => (
                <li key={o} className="flex gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-success" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Stack</p>
            <div className="flex flex-wrap gap-1.5">
              {course.stack.map((s) => (
                <span key={s} className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">{s}</span>
              ))}
            </div>
          </div>
        </div>

        {user && (
          <div className="mt-6">
            <div className="mb-1.5 flex items-baseline justify-between text-xs text-muted-foreground">
              <span>Progress</span>
              <span className="font-semibold text-foreground">{completedSet.size} / {course.chapters.length}</span>
            </div>
            <Progress value={(completedSet.size / course.chapters.length) * 100} className="h-2" />
          </div>
        )}

        <div className="mt-6">
          <Button size="lg" asChild>
            <Link to="/learn/$courseId/$chapterId" params={{ courseId: course.slug, chapterId: firstIncomplete.id }}>
              {completedSet.size > 0 ? "Continue where you left off" : "Start chapter 1"}
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </header>

      <section className="mt-10">
        <h2 className="mb-4 text-2xl">Chapters</h2>
        <ol className="space-y-2">
          {course.chapters.map((ch, i) => {
            const isDone = completedSet.has(ch.id);
            const prevDone = i === 0 || completedSet.has(course.chapters[i - 1].id);
            const locked = !!user && !prevDone && !isDone;
            const showLocked = user ? locked : false;
            const Element = showLocked ? "div" : Link;
            const commonClass = `flex items-center gap-4 rounded-2xl border border-border p-4 transition ${
              showLocked ? "cursor-not-allowed bg-muted/40 opacity-70" : "bg-card shadow-soft hover:-translate-y-0.5 hover:shadow-lift"
            }`;
            const inner = (
              <>
                <div className={`grid h-11 w-11 flex-none place-items-center rounded-xl ${
                  isDone ? "bg-success text-success-foreground" :
                  showLocked ? "bg-muted text-muted-foreground" :
                  "bg-primary-soft text-primary"
                }`}>
                  {isDone ? <CheckCircle2 className="h-5 w-5" /> :
                   showLocked ? <Lock className="h-4 w-4" /> :
                   <PlayCircle className="h-5 w-5" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold">{ch.title}</h3>
                    <span className="text-xs text-muted-foreground">{ch.minutes} min</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{ch.summary}</p>
                </div>
              </>
            );
            return (
              <li key={ch.id}>
                {showLocked ? (
                  <div className={commonClass}>{inner}</div>
                ) : (
                  <Link
                    to="/learn/$courseId/$chapterId"
                    params={{ courseId: course.slug, chapterId: ch.id }}
                    className={commonClass}
                  >
                    {inner}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
        {!user && (
          <p className="mt-4 text-center text-sm text-muted-foreground">
            <Link to="/auth" search={{ mode: "signup" }} className="font-medium text-primary hover:underline">Create a free account</Link> to save your progress across chapters.
          </p>
        )}
      </section>
    </div>
  );
}
