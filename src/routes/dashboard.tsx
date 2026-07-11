import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { courses } from "@/lib/courses";
import { useAllProgress } from "@/lib/progress";
import { useAuth } from "@/lib/auth-context";
import { supabase } from "@/integrations/supabase/client";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { ArrowRight, Trophy } from "lucide-react";
import { useEffect } from "react";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Your dashboard — BuilderPath" }, { name: "robots", content: "noindex" }] }),
  component: Dashboard,
});

function Dashboard() {
  const { user, loading } = useAuth();
  const { data: progress } = useAllProgress();

  useEffect(() => {
    if (!loading && !user) {
      // client-side redirect since we can't SSR-check localStorage session
      window.location.href = "/auth";
    }
  }, [loading, user]);

  if (loading || !user) {
    return <div className="p-16 text-center text-muted-foreground">Loading…</div>;
  }

  const totalDone = Object.values(progress ?? {}).reduce((n, s) => n + s.size, 0);

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <header className="mb-10 rounded-3xl bg-primary p-8 text-primary-foreground shadow-lift">
        <p className="text-sm opacity-80">Welcome back</p>
        <h1 className="mt-1 text-3xl text-primary-foreground">{user.user_metadata?.display_name || user.email}</h1>
        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-3 py-1 text-sm">
          <Trophy className="h-4 w-4" /> {totalDone} chapter{totalDone === 1 ? "" : "s"} completed
        </div>
      </header>

      <h2 className="mb-4 text-2xl">Your courses</h2>
      <div className="grid gap-4">
        {courses.map((c) => {
          const done = progress?.[c.id]?.size ?? 0;
          const total = c.chapters.length;
          const pct = Math.round((done / total) * 100);
          const nextChapter = c.chapters.find((ch) => !progress?.[c.id]?.has(ch.id)) ?? c.chapters[0];
          return (
            <div key={c.id} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-xl">{c.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{c.tagline}</p>
                  <div className="mt-4 max-w-md">
                    <div className="mb-1 flex justify-between text-xs text-muted-foreground">
                      <span>{done} / {total} chapters</span>
                      <span className="font-semibold text-foreground">{pct}%</span>
                    </div>
                    <Progress value={pct} className="h-2" />
                  </div>
                </div>
                <Button asChild>
                  <Link to="/learn/$courseId/$chapterId" params={{ courseId: c.slug, chapterId: nextChapter.id }}>
                    {done === 0 ? "Start" : done === total ? "Review" : "Continue"} <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-10 text-center">
        <Button variant="outline" onClick={() => supabase.auth.signOut()}>Sign out</Button>
      </div>
    </div>
  );
}
