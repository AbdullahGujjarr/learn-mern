import { createFileRoute, Link, notFound, useRouter } from "@tanstack/react-router";
import { getChapter, type Chapter, type Course } from "@/lib/courses";
import { ChapterContent } from "@/components/ChapterContent";
import { useCourseProgress, useMarkComplete } from "@/lib/progress";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, CheckCircle2, Lock } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/learn/$courseId/$chapterId")({
  loader: ({ params }) => {
    const result = getChapter(params.courseId, params.chapterId);
    if (!result) throw notFound();
    return result;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${(loaderData as { chapter: Chapter }).chapter.title} — BuilderPath` },
          { name: "description", content: (loaderData as { chapter: Chapter }).chapter.summary },
        ]
      : [{ title: "Chapter" }, { name: "robots", content: "noindex" }],
  }),
  component: ChapterView,
});

function ChapterView() {
  const data = Route.useLoaderData() as {
    course: Course; chapter: Chapter; index: number; prev: Chapter | null; next: Chapter | null;
  };
  const { course, chapter, index, prev, next } = data;
  const { user, loading } = useAuth();
  const router = useRouter();
  const { data: done } = useCourseProgress(course.id);
  const mark = useMarkComplete();

  if (!loading && !user) {
    return (
      <div className="mx-auto max-w-md px-6 py-24 text-center">
        <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-primary-soft text-primary">
          <Lock className="h-5 w-5" />
        </div>
        <h1 className="text-2xl">Sign in to keep learning</h1>
        <p className="mt-2 text-muted-foreground">Save your progress across chapters and come back where you left off.</p>
        <Button className="mt-6" asChild>
          <Link to="/auth" search={{ mode: "signup", redirect: `/learn/${course.slug}/${chapter.id}` }}>Create free account</Link>
        </Button>
      </div>
    );
  }

  const isDone = done?.has(chapter.id) ?? false;
  const prevDone = index === 0 || (done?.has(course.chapters[index - 1].id) ?? false);

  if (user && !prevDone && !isDone) {
    return (
      <div className="mx-auto max-w-md px-6 py-24 text-center">
        <Lock className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
        <h1 className="text-2xl">Complete the previous chapter first</h1>
        <p className="mt-2 text-muted-foreground">Finish "{course.chapters[index - 1].title}" to unlock this one.</p>
        <Button className="mt-6" asChild>
          <Link to="/learn/$courseId/$chapterId" params={{ courseId: course.slug, chapterId: course.chapters[index - 1].id }}>
            Go to previous chapter
          </Link>
        </Button>
      </div>
    );
  }

  const complete = async () => {
    try {
      await mark.mutateAsync({ courseId: course.id, chapterId: chapter.id });
      toast.success("Chapter complete!");
      if (next) {
        router.navigate({ to: "/learn/$courseId/$chapterId", params: { courseId: course.slug, chapterId: next.id } });
      }
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not save progress");
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <Link to="/courses/$courseId" params={{ courseId: course.slug }} className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-3.5 w-3.5" /> {course.title}
      </Link>

      <div className="mb-6 flex items-center gap-3 text-xs text-muted-foreground">
        <span>Chapter {index + 1} of {course.chapters.length}</span>
        <span>·</span>
        <span>{chapter.minutes} min read</span>
        {isDone && <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 text-success"><CheckCircle2 className="h-3 w-3" /> Completed</span>}
      </div>

      <h1 className="mb-2 text-4xl">{chapter.title}</h1>
      <p className="mb-8 text-lg text-muted-foreground">{chapter.summary}</p>

      <ChapterContent blocks={chapter.blocks} />

      <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
        {prev ? (
          <Button variant="ghost" asChild>
            <Link to="/learn/$courseId/$chapterId" params={{ courseId: course.slug, chapterId: prev.id }}>
              <ArrowLeft className="mr-1 h-4 w-4" /> {prev.title}
            </Link>
          </Button>
        ) : <span />}
        <div className="flex gap-2">
          {!isDone && (
            <Button onClick={complete} disabled={mark.isPending}>
              <CheckCircle2 className="mr-1 h-4 w-4" />
              {mark.isPending ? "Saving…" : next ? "Complete & continue" : "Mark complete"}
            </Button>
          )}
          {isDone && next && (
            <Button asChild>
              <Link to="/learn/$courseId/$chapterId" params={{ courseId: course.slug, chapterId: next.id }}>
                Next: {next.title} <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
