import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

import heroCouple from "@/assets/hero-couple.jpg";
import storyWalk from "@/assets/story-walk.jpg";
import { AppHeader } from "@/components/AppHeader";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { POST_AUTH_STORAGE_KEY, sanitizeRedirectPath } from "@/lib/dating";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Soul Mate — Meaningful Dating & Genuine Connection" },
      {
        name: "description",
        content:
          "Meet people looking for long-term relationships and genuine conversation on Soul Mate.",
      },
      { property: "og:title", content: "Soul Mate — Meaningful Dating & Genuine Connection" },
      {
        property: "og:description",
        content:
          "Meet people looking for long-term relationships and genuine conversation on Soul Mate.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const navigate = useNavigate();
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    let active = true;
    const redirectIfPendingAuth = () => {
      const stored = window.sessionStorage.getItem(POST_AUTH_STORAGE_KEY);
      if (stored) {
        window.sessionStorage.removeItem(POST_AUTH_STORAGE_KEY);
        const dest = sanitizeRedirectPath(stored);
        navigate({ to: dest as "/discover", replace: true });
      }
    };

    supabase.auth.getUser().then(({ data }) => {
      if (!active) return;
      const isAuth = Boolean(data.user);
      setSignedIn(isAuth);
      if (isAuth) redirectIfPendingAuth();
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      const isAuth = Boolean(session?.user);
      setSignedIn(isAuth);
      if (isAuth) redirectIfPendingAuth();
    });
    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <section className="relative min-h-[85vh] max-h-[920px] w-full overflow-hidden">
        <img
          src={heroCouple}
          alt="A couple laughing together over coffee at golden hour"
          className="absolute inset-0 h-full w-full object-cover object-[72%_center] sm:object-center"
        />
        <div className="hero-scrim-overlay absolute inset-0" aria-hidden="true" />
        <AppHeader overlay authenticatedHint={signedIn} />

        <div className="relative z-10 mx-auto flex min-h-[85vh] max-h-[920px] max-w-6xl items-end px-4 pb-16 pt-28 sm:items-center sm:px-6 sm:pb-12">
          <div className="max-w-xl text-hero-ink">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-hero-muted">
              Meaningful dating
            </p>
            <h1 className="mt-4 text-5xl font-normal leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
              Meet the person worth deleting the app for.
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-hero-muted sm:text-lg">
              Soul Mate brings together people who care about real conversation, shared values, and
              building something that lasts.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {signedIn ? (
                <Button asChild variant="hero" size="lg" className="h-12 px-7 text-base">
                  <Link to="/discover">
                    Open Discover
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
              ) : (
                <>
                  <Button asChild variant="hero" size="lg" className="h-12 px-7 text-base">
                    <Link to="/auth" search={{ mode: "signup" }}>
                      Start your profile
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </Button>
                  <Button asChild variant="heroOutline" size="lg" className="h-12 px-6 text-base">
                    <Link to="/auth" search={{ mode: "signin" }}>
                      Sign in
                    </Link>
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-tint py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <img
              src={storyWalk}
              alt="Two people smiling while walking with coffee down a sunlit street"
              className="aspect-[4/3] w-full rounded-2xl object-cover shadow-md"
            />
          </div>
          <div className="space-y-8 lg:col-span-6 lg:pl-6">
            <h2 className="text-3xl font-normal tracking-tight sm:text-4xl">
              Slower browsing. Better conversations.
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium">Profiles built around real life</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Share your photos, relationship goals, and a conversation prompt so every match
                  begins with something genuine to talk about.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium">Mutual interest only</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Your choices stay private until two people like each other. No crowded inboxes or
                  unwanted messages.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium">Private live messaging</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  When a match happens, jump straight into a real-time chat and plan a first coffee
                  when it feels right.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-background py-14">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="font-display text-2xl font-normal">Ready to meet someone real?</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Create your Soul Mate profile in a couple of minutes.
            </p>
          </div>
          <Button asChild size="lg" className="rounded-full px-7">
            {signedIn ? (
              <Link to="/discover">Go to Discover</Link>
            ) : (
              <Link to="/auth" search={{ mode: "signup" }}>
                Join Soul Mate
              </Link>
            )}
          </Button>
        </div>
      </footer>
    </div>
  );
}
