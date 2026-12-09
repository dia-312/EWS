"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

/** Registers the service worker (production only: in development it would hide code changes). */
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => {
      /* the site works the same without it */
    });
  }, []);
  return null;
}

/** Fired once the browser prompt was used, so the footer button and the bubble both go away. */
const PROMPT_USED = "ews-install-prompt-used";

type InstallPrompt = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

/**
 * "Install the app" button. It only appears when the browser says the site can
 * be installed (Chrome and Edge on Android and desktop), and disappears once it is.
 */
export function InstallButton() {
  const t = useTranslations("store.pwa");
  const [prompt, setPrompt] = useState<InstallPrompt | null>(null);

  useEffect(() => {
    function onPrompt(event: Event) {
      event.preventDefault();
      setPrompt(event as InstallPrompt);
    }
    function onInstalled() {
      setPrompt(null);
    }
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    window.addEventListener(PROMPT_USED, onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
      window.removeEventListener(PROMPT_USED, onInstalled);
    };
  }, []);

  if (!prompt) return null;

  return (
    <Button
      variant="accent"
      size="sm"
      className="rounded-pill ring-1 ring-white/25"
      data-install-app
      onClick={async () => {
        await prompt.prompt();
        await prompt.userChoice;
        // the browser allows one prompt per event: hide every install button
        window.dispatchEvent(new Event(PROMPT_USED));
      }}
    >
      {t("install")}
    </Button>
  );
}

const DISMISS_KEY = "ews-install-bubble-dismissed";
const DISMISS_DAYS = 14;

/**
 * Floating bubble with the store's icon in the bottom-right corner: one tap opens the
 * browser's install prompt (the site is added to the phone's home screen). Like the
 * footer button it only appears when the browser says the site can be installed, and
 * the visitor can close it (it stays hidden for two weeks).
 */
export function InstallBubble({ logoUrl }: { logoUrl?: string | null }) {
  const t = useTranslations("store.pwa");
  const [prompt, setPrompt] = useState<InstallPrompt | null>(null);

  useEffect(() => {
    try {
      const until = Number(localStorage.getItem(DISMISS_KEY) ?? 0);
      if (until > Date.now()) return;
    } catch {
      /* storage blocked: just show it */
    }
    function onPrompt(event: Event) {
      event.preventDefault();
      setPrompt(event as InstallPrompt);
    }
    function onInstalled() {
      setPrompt(null);
    }
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    window.addEventListener(PROMPT_USED, onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
      window.removeEventListener(PROMPT_USED, onInstalled);
    };
  }, []);

  if (!prompt) return null;

  function dismiss() {
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now() + DISMISS_DAYS * 86_400_000));
    } catch {
      /* ignore */
    }
    setPrompt(null);
  }

  return (
    <div className="fixed bottom-4 right-4 z-40" data-install-bubble>
      <button
        type="button"
        onClick={async () => {
          await prompt.prompt();
          await prompt.userChoice;
          window.dispatchEvent(new Event(PROMPT_USED));
        }}
        aria-label={t("install")}
        title={t("install")}
        className="block size-14 overflow-hidden rounded-2xl bg-background shadow-lift ring-2 ring-white/70 transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoUrl || "/pwa-icon/192"} alt="" width={56} height={56} className="size-full object-cover" />
      </button>
      <button
        type="button"
        onClick={dismiss}
        aria-label={t("dismiss")}
        className="absolute -start-2 -top-2 flex size-6 items-center justify-center rounded-full bg-secondary text-sm leading-none text-secondary-foreground shadow-sm ring-1 ring-white/30"
      >
        ×
      </button>
    </div>
  );
}
