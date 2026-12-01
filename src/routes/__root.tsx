import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  useLocation,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { AuthProvider, useAuth } from "@/lib/auth-context";
import { SiteHeader } from "@/components/SiteHeader";
import { Toaster } from "@/components/ui/sonner";

// Lovable's hosting answers /~oauth/* itself. If the app ever renders one of
// those paths (served from localhost/Vercel, or an old build), it is a broken
// Google sign-in round-trip, not a missing page: send the user to the courses
// page instead of showing a 404.
const isOAuthPath = (path: string) => path.startsWith("/~oauth");

function NotFoundComponent() {
  const oauthPath = isOAuthPath(useLocation({ select: (l) => l.pathname }));
  useEffect(() => {
    if (!oauthPath) return;
    sessionStorage.removeItem("postAuthRedirect");
    window.location.replace("/courses");
  }, [oauthPath]);

  if (oauthPath) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4 text-muted-foreground">
        Finishing sign-in…
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="font-mono text-sm uppercase tracking-widest text-muted-foreground">404</p>
        <h1 className="mt-3 text-3xl">This page doesn't exist</h1>
        <p className="mt-2 text-muted-foreground">Try heading back to the course catalog.</p>
        <a href="/courses" className="mt-6 inline-flex rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
          Browse courses
        </a>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-2xl">Something went wrong</h1>
        <p className="mt-2 text-sm text-muted-foreground">Try refreshing the page.</p>
        <button
          onClick={() => { router.invalidate(); reset(); }}
          className="mt-6 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
        >Try again</button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "mern— Learn to code by building complete real-world projects" },
      { name: "description", content: "Interactive tutorials that guide you file-by-file through building production-ready MERN, chat, and AI apps in your own editor." },
      { property: "og:title", content: "mern— Learn to code by building complete real-world projects" },
      { property: "og:description", content: "Interactive tutorials that guide you file-by-file through building production-ready MERN, chat, and AI apps in your own editor." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "mern— Learn to code by building complete real-world projects" },
      { name: "twitter:description", content: "Interactive tutorials that guide you file-by-file through building production-ready MERN, chat, and AI apps in your own editor." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/cb241b6c-b798-42a1-8e6a-7981a6f69332/id-preview-51a176ba--2200c56c-640c-4b23-8995-379fda269a7b.lovable.app-1783924725226.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/cb241b6c-b798-42a1-8e6a-7981a6f69332/id-preview-51a176ba--2200c56c-640c-4b23-8995-379fda269a7b.lovable.app-1783924725226.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Nunito:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("builderpath-theme");if(t!=="dark"&&t!=="light"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}if(t==="dark")document.documentElement.classList.add("dark")}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function PostAuthRedirect() {
  const { user, loading } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (loading || !user) return;
    const target = sessionStorage.getItem("postAuthRedirect");
    if (!target) return;
    sessionStorage.removeItem("postAuthRedirect");
    if (!target.startsWith("/") || target.startsWith("//")) return;
    if (target === window.location.pathname) {
      // Already here (e.g. Google returned to /courses): just drop the token hash.
      if (window.location.hash) history.replaceState(null, "", target + window.location.search);
      return;
    }
    window.location.assign(target);
  }, [user, loading, router]);
  return null;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <PostAuthRedirect />
        <div className="flex min-h-screen flex-col bg-background">
          <SiteHeader />
          <main className="flex-1">
            <Outlet />
          </main>

          <footer className="border-t border-border/60 bg-surface py-8 text-center text-sm text-muted-foreground">
            Built with care for people who want to become real developers.
          </footer>
        </div>
        <Toaster richColors position="top-center" />
      </AuthProvider>
    </QueryClientProvider>
  );
}
