import { lovable } from "@/integrations/lovable";
import { supabase } from "@/integrations/supabase/client";

export type GoogleSignInResult = { redirected: true } | { redirected: false; error: Error | null };

/**
 * Lovable Cloud's managed Google sign-in goes through a same-origin broker at
 * `/~oauth/initiate`. That route only exists when the app is served by Lovable
 * (*.lovable.app, the editor preview, or a custom domain connected in Lovable).
 * Anywhere else (localhost, Vercel, Netlify…) it 404s or hits the SPA fallback,
 * and the old code sent the browser straight to that dead page.
 *
 * The broker answers with a redirect to oauth.lovable.app, so a manual-redirect
 * fetch comes back as an `opaqueredirect` only when it is really there.
 */
async function lovableBrokerAvailable(): Promise<boolean> {
  // Inside the Lovable editor preview the helper uses a popup, not a redirect,
  // and the broker is always present.
  if (window.self !== window.top) return true;
  try {
    const res = await fetch("/~oauth/initiate", { redirect: "manual", cache: "no-store" });
    return res.type === "opaqueredirect";
  } catch {
    return false;
  }
}

/**
 * Off Lovable hosting, fall back to Supabase's own Google provider. That only
 * works once Google OAuth credentials are configured for the backend and this
 * origin is an allowed redirect URL, so check first and surface a readable error
 * instead of dumping the user on a raw JSON error page.
 */
async function supabaseGoogleSignIn(redirectTo: string): Promise<GoogleSignInResult> {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo, skipBrowserRedirect: true },
  });
  if (error) return { redirected: false, error };
  if (!data?.url) return { redirected: false, error: new Error("Google sign-in is unavailable") };

  try {
    const probe = await fetch(data.url, { redirect: "manual", cache: "no-store" });
    if (probe.type !== "opaqueredirect" && !probe.ok) {
      const body = (await probe.json().catch(() => null)) as { msg?: string } | null;
      const reason = body?.msg ?? `HTTP ${probe.status}`;
      return {
        redirected: false,
        error: new Error(
          `Google sign-in isn't set up for ${window.location.host} (${reason}). ` +
            "Use the published Lovable URL, or add your own Google OAuth credentials in Lovable Cloud.",
        ),
      };
    }
  } catch {
    // Network/CORS hiccup on the probe: let the real redirect try anyway.
  }

  window.location.assign(data.url);
  return { redirected: true };
}

/** Where Google sends the user back to. Must be a page the app really serves. */
export const GOOGLE_RETURN_PATH = "/courses";

export async function signInWithGoogle(): Promise<GoogleSignInResult> {
  const redirectTo = window.location.origin + GOOGLE_RETURN_PATH;

  if (await lovableBrokerAvailable()) {
    const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: redirectTo });
    if ("redirected" in result && result.redirected) return { redirected: true };
    return { redirected: false, error: result.error ?? null };
  }

  return supabaseGoogleSignIn(redirectTo);
}
