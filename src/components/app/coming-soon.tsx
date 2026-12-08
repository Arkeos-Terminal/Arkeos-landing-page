import { Link } from "@tanstack/react-router";
import type { AppTheme } from "./app-shell";
import { AppShell } from "./app-shell";

/**
 * Placeholder for app tabs whose screens are built in later slices.
 * Keeps navigation working (no dead ends / 404s) while making it obvious
 * the screen is still to come.
 */
export function ComingSoon({
  title,
  blurb,
  theme,
  active,
}: {
  title: string;
  blurb: string;
  theme: AppTheme;
  active: string;
}) {
  return (
    <AppShell theme={theme} active={active}>
      <div className="app-card mx-auto mt-10 max-w-lg p-8 text-center sm:mt-16">
        <p className="font-display text-sm tracking-wide text-[#ff0082]">
          COMING SOON
        </p>
        <h1 className="mt-2 font-display text-3xl">{title}</h1>
        <p className="mt-3 text-sm font-bold leading-relaxed text-neutral-600">
          {blurb}
        </p>
        <p className="mt-4 text-xs font-bold text-neutral-500">
          This screen is next in the build — the home page works today.
        </p>
        <Link
          to="/app"
          className="mt-6 inline-block rounded-pill border-2 border-black bg-[#ff0082] px-6 py-2.5 font-display text-white shadow-[3px_3px_0_#14110f] transition-transform hover:scale-105 active:scale-95"
        >
          BACK TO HOME
        </Link>
      </div>
    </AppShell>
  );
}
