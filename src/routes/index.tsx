import { createFileRoute, Link } from "@tanstack/react-router";
import { courses } from "@/lib/courses";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code2, Compass, GraduationCap, Sparkles, Terminal, Wrench } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BuilderPath — Learn to code by building complete real-world projects" },
      { name: "description", content: "Interactive tutorials that guide you file-by-file through building production-ready MERN, chat, and AI apps in your own editor." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-primary-soft/60 blur-3xl" />
          <div className="absolute top-40 right-20 h-64 w-64 rounded-full bg-accent-soft/70 blur-3xl" />
        </div>
        <div className="mx-auto max-w-5xl px-6 pt-20 pb-16 text-center">
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-soft">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            Not a video course. Not a code playground. Something better.
          </div>
          <h1 className="mx-auto max-w-3xl text-5xl leading-[1.05] md:text-6xl">
            Learn to build real apps <span className="text-primary">in your own VS Code.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            BuilderPath is a senior developer, sitting next to you, guiding you file-by-file through complete, production-ready projects — from empty folder to running app.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button size="lg" asChild>
              <Link to="/courses">Explore courses <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/auth" search={{ mode: "signup" }}>Create free account</Link>
            </Button>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">You keep the code. You run the terminal. We keep you unstuck.</p>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-2 text-center text-3xl">How it works</h2>
        <p className="mb-10 text-center text-muted-foreground">Everything happens on your machine. We just walk beside you.</p>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: Compass, title: "Pick a project", body: "Choose from real, complete apps — MERN auth, real-time chat, AI chatbot. No toy examples." },
            { icon: Terminal, title: "Follow along in your editor", body: "Every command, every file, every folder — with the exact code and a plain-English explanation." },
            { icon: GraduationCap, title: "Understand the why", body: "Every chapter closes with 'Why did we do it this way?' — the reasoning most tutorials skip." },
          ].map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-2xl border border-border/60 bg-card p-6 shadow-soft">
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mb-1.5 text-lg">{title}</h3>
              <p className="text-sm text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Courses */}
      <section className="bg-surface py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="text-3xl">Available now</h2>
              <p className="mt-1 text-muted-foreground">Three complete, real-world projects. More on the way.</p>
            </div>
            <Button variant="ghost" asChild className="hidden md:inline-flex">
              <Link to="/courses">All courses <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {courses.map((c, i) => (
              <Link
                key={c.id}
                to="/courses/$courseId"
                params={{ courseId: c.slug }}
                className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-medium text-primary">
                    Course {i + 1}
                  </span>
                  <span className="text-xs text-muted-foreground">{c.hours}h · {c.level}</span>
                </div>
                <h3 className="mb-2 text-xl">{c.title}</h3>
                <p className="mb-4 flex-1 text-sm text-muted-foreground">{c.tagline}</p>
                <div className="flex flex-wrap gap-1.5">
                  {c.stack.slice(0, 4).map((s) => (
                    <span key={s} className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground">{s}</span>
                  ))}
                </div>
                <div className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary">
                  View chapters <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <div className="mx-auto mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
          <Wrench className="h-5 w-5" />
        </div>
        <h2 className="text-3xl">We teach the "why," not just the "what."</h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          Most tutorials hand you code and move on. BuilderPath explains every command, every folder, every line — the way a senior engineer would mentor you in your first job.
        </p>
        <div className="mt-10 grid gap-4 text-left md:grid-cols-2">
          {[
            { q: "Why this folder?", a: "Because production apps split concerns — routes, controllers, models. Skipping this early makes rewriting hell later." },
            { q: "Why bcrypt with a salt?", a: "So a stolen database doesn't = stolen passwords. Two users with the same password end up with different hashes." },
            { q: "Why WebSockets for chat?", a: "Polling wastes bandwidth and lags. One long connection lets the server push instantly, at 1/10 the cost." },
            { q: "Why keep the AI key on the server?", a: "The browser is untrusted. Anyone can open devtools and steal a key that ships to the client." },
          ].map((x) => (
            <div key={x.q} className="rounded-xl border border-border bg-card p-5 shadow-soft">
              <p className="mb-1 flex items-center gap-2 font-medium text-foreground">
                <Code2 className="h-4 w-4 text-accent" /> {x.q}
              </p>
              <p className="text-sm text-muted-foreground">{x.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-6 pb-24">
        <div className="rounded-3xl bg-primary p-10 text-center text-primary-foreground shadow-lift">
          <h2 className="text-3xl text-primary-foreground">Start your first project today.</h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-foreground/80">
            Free forever. Save your progress across chapters. Come back tomorrow and pick up exactly where you left off.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/auth" search={{ mode: "signup" }}>Create free account</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground" asChild>
              <Link to="/courses">Browse courses</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
