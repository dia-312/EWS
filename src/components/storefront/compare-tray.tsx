"use client";

import { useTranslations } from "next-intl";
import { buttonClass } from "@/components/ui/button";
import { Link, usePathname } from "@/i18n/navigation";
import { MAX_COMPARE, compareHref } from "@/lib/shop-state";
import { useShopStore } from "@/lib/shop-store";

const NONE: string[] = [];

/** Floating bar that shows what is selected for comparison and leads to the comparison page. */
export function CompareTray() {
  const t = useTranslations("store.shop");
  const pathname = usePathname();
  // Select stored values as they are: a selector that builds a new array or object
  // on every call (such as `hydrated ? list : []`) makes Zustand 5 re-render forever.
  const hydrated = useShopStore((state) => state.hydrated);
  const saved = useShopStore((state) => state.compare);
  const compare = hydrated ? saved : NONE;
  const clear = useShopStore((state) => state.clearCompare);

  // The comparison page has its own controls.
  if (compare.length === 0 || pathname.startsWith("/compare")) return null;
  const ready = compare.length >= 2;

  return (
    <aside
      aria-label={t("trayLabel")}
      className="fixed bottom-20 start-4 z-40 flex max-w-[calc(100%-6rem)] flex-wrap items-center gap-2 rounded-3xl border border-border/70 bg-glass p-2 ps-4 shadow-lift backdrop-blur-xl sm:max-w-none"
    >
      <span className="text-sm font-medium" role="status">
        {t("selected", { count: compare.length, max: MAX_COMPARE })}
      </span>
      {ready ? (
        <Link href={compareHref(compare)} className={`${buttonClass("primary", "sm")} rounded-pill px-4`}>
          {t("compareNow")}
        </Link>
      ) : (
        <span className="text-xs text-muted">{t("addOneMore")}</span>
      )}
      <button
        type="button"
        onClick={clear}
        className="rounded-lg px-2 py-1 text-sm text-muted underline underline-offset-2 hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
      >
        {t("clear")}
      </button>
    </aside>
  );
}
