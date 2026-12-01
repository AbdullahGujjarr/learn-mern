import { createLovableAuth } from "@lovable.dev/cloud-auth-js";
import { lovable } from "@/integrations/lovable";

export type GoogleSignInResult = { redirected: true } | { redirected: false; error: Error | null };

/** Where Google sends the user back to. Must be a page the app really serves. */
export const GOOGLE_RETURN_PATH = "/courses";

/**
 * The app's Lovable-hosted address. Lovable Cloud's managed Google sign-in runs
 * through a broker at `<lovable address>/~oauth/initiate`. That route only exists
 * on Lovable's hosting, so on Vercel (or localhost) `/~oauth/initiate` is a 404.
 * Off Lovable we send the user to the broker on this address instead.
 * Override with VITE_LOVABLE_APP_URL if the published address changes.
 */
const LOVABLE_APP_URL = (
  import.meta.env.VITE_LOVABLE_APP_URL || "https://learn-mern.lovable.app"
).replace(/\/+$/, "");

/**
 * True when this origin serves the broker itself (Lovable hosting, the editor
 * preview, or a custom domain connected in Lovable). The broker answers with a
 * redirect, so a manual-redirect fetch is an `opaqueredirect` only when it's real;
 * on Vercel it's a 404 (or an SPA fallback page).
 */
async function sameOriginBrokerAvailable(): Promise<boolean> {
  // Inside the Lovable editor preview the helper uses a popup and the broker is there.
  if (window.self !== window.top) return true;
  try {
    const res = await fetch("/~oauth/initiate", { redirect: "manual", cache: "no-store" });
    return res.type === "opaqueredirect";
  } catch {
    return false;
  }
}

export async function signInWithGoogle(): Promise<GoogleSignInResult> {
  const redirectUri = window.location.origin + GOOGLE_RETURN_PATH;

  if (await sameOriginBrokerAvailable()) {
    const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: redirectUri });
    if ("redirected" in result && result.redirected) return { redirected: true };
    return { redirected: false, error: result.error ?? null };
  }

  // External hosting (e.g. Vercel). Lovable then returns the user to
  // `redirectUri` with the session in the URL, which supabase-js picks up.
  // This origin must be listed in Lovable → Users → Settings → Advanced →
  // Redirect URLs, or Lovable shows "redirect_uri is not allowed".
  const externalBroker = createLovableAuth({
    oauthBrokerUrl: `${LOVABLE_APP_URL}/~oauth/initiate`,
  });
  const result = await externalBroker.signInWithOAuth("google", { redirect_uri: redirectUri });
  if ("redirected" in result && result.redirected) return { redirected: true };
  return {
    redirected: false,
    error: result.error ?? new Error("Google sign-in didn't complete. Please try again."),
  };
}
