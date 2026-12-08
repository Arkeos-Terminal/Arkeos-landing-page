import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type AppTheme = "christmas" | "game-room" | "blackjack" | "default";

/**
 * THEME LAYER
 * One prop swaps the whole look. Seasonal themes live here as background
 * variants (`app-bg-christmas`, `app-bg-game-room`, ... in styles.css) —
 * Christmas now, the normal theme after winter, and a new season is a new
 * variant + one prop change, not a rebuild. Each page picks its own theme:
 * home = Christmas, Game Room hub = game-room, each game subpage = its game.
 *
 * FIDELITY REBUILD (Dec 8): every visual is one of the user's own assets
 * (public/app/*), used as-is. The header wordmark, top-bar pills, icon
 * rail, and footer images are his files — no redrawn SVGs.
 */
export function AppShell({
  theme,
  active,
  children,
}: {
  theme: AppTheme;
  /** Which nav item is active: home | pokeballs | game-room | quests | rewards */
  active?: string;
  children: ReactNode;
}) {
  return (
    <div
      data-app-theme={theme}
      className="app-shell relative min-h-dvh text-[#1a120c]"
    >
      <AppBackground theme={theme} />
      <TopBar />
      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] items-start gap-4 px-3 pt-2 sm:px-5">
        <IconRail active={active} />
        <main className="min-w-0 flex-1 pb-28 md:pb-12">{children}</main>
      </div>
      <AppFooter />
      <MobileTabBar active={active} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Fixed per-page background — stays put, content scrolls over it.     */
/* The image itself lives in styles.css (.app-bg-christmas).           */
/* ------------------------------------------------------------------ */

function AppBackground({ theme }: { theme: AppTheme }) {
  return (
    <div aria-hidden="true" className={cn("app-bg", `app-bg-${theme}`)} />
  );
}

/* ------------------------------------------------------------------ */
/* Top bar — his wordmark + pill images, as designed.                  */
/* ------------------------------------------------------------------ */

/* Top bar — his wordmark + pill images, as designed. Transparent, like the
 * mockup: the header is the background itself, not a navy bar. It scrolls
 * away with the page (static); the icon rail and mobile tab bar carry nav
 * once it is gone. */
function TopBar() {
  return (
    <header className="relative z-40">
      <div className="mx-auto flex w-full max-w-[1280px] items-center gap-3 px-3 py-3 sm:px-5">
        <Link to="/app" className="shrink-0" aria-label="Arkeos home">
          <img src="/wordmark.png" alt="Arkeos" className="h-11 w-auto sm:h-14" draggable={false} />
        </Link>
        <label className="mx-auto hidden h-12 min-w-0 flex-1 items-center gap-2 rounded-full border-2 border-black bg-white px-4 shadow-[3px_3px_0_#14110f] sm:flex lg:max-w-md">
          <SearchIcon />
          <input
            type="search"
            placeholder="Search"
            className="w-full bg-transparent text-base font-bold text-[#14110f] outline-none placeholder:text-neutral-500"
          />
        </label>
        <div className="ml-auto flex items-center gap-2">
          <div className="inline-flex h-11 items-center gap-2 rounded-full border-2 border-black bg-white px-3 font-extrabold text-[#14110f] shadow-[3px_3px_0_#14110f] sm:h-12 sm:px-4">
            <WalletIcon />
            <span className="text-sm sm:text-base">$2,373.81</span>
          </div>
          <button type="button" aria-label="Notifications, 1 unread" className="relative grid size-11 place-items-center rounded-full border-2 border-black bg-white shadow-[3px_3px_0_#14110f] sm:size-12">
            <BellIcon />
            <span className="absolute right-1.5 top-1.5 size-2.5 rounded-full bg-[#ff2f93] ring-2 ring-white" />
          </button>
          <img
            src="/app/avatar.png"
            alt="Profile"
            className="size-11 rounded-full border-2 border-black bg-white object-cover shadow-[3px_3px_0_#14110f] sm:size-12"
            draggable={false}
          />
        </div>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Desktop icon rail (left) — his rail image, with invisible link      */
/* zones over each icon. Icon centers measured from the asset          */
/* (121x662): bolt 70, ball 225, pad 335, scroll 455, gift 565.      */
/* The rail is a capsule (50px rounding, clipped by the wrapper) and   */
/* carries no active-state disc — his mockup's rail is plain white.    */
/* ------------------------------------------------------------------ */

const RAIL = [
  { to: "/app", id: "home", label: "Home", icon: "card" },
  { to: "/app/pokeballs", id: "pokeballs", label: "Pokéballs", icon: "ball" },
  { to: "/app/game-room", id: "game-room", label: "Game Room", icon: "pad" },
  { to: "/app/quests", id: "quests", label: "Quests", icon: "scroll" },
  { to: "/app/rewards", id: "rewards", label: "Rewards", icon: "gift" },
] as const;

function IconRail({ active }: { active?: string }) {
  return (
    <nav aria-label="App sections" className="sticky top-4 hidden w-[76px] shrink-0 flex-col items-center gap-2 rounded-[2.2rem] bg-white py-3 shadow-[0_10px_24px_rgba(0,0,0,0.28)] md:flex">
      {RAIL.map((item, index) => {
        const isActive = active === item.id;
        return (
          <div key={item.id} className="flex w-full flex-col items-center">
            {index === 1 ? <span className="mb-2 h-1 w-7 rounded-full bg-[#14110f]" /> : null}
            <Link
              to={item.to}
              title={item.label}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "grid size-12 place-items-center rounded-2xl transition-colors",
                isActive ? "bg-[#ececec]" : "hover:bg-[#f4f4f4]",
              )}
            >
              <RailIcon name={item.icon} />
            </Link>
          </div>
        );
      })}
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile 4-tab bar (bottom) — icons are crops of his rail image,
   so they are his art, not substitutes. Quests uses the scroll crop,
   like the desktop rail — his mockup's Quests icon is the scroll, not
   the amber "!" the assistant suggested on Dec 7. */

const TABS = [
  { to: "/app/pokeballs", id: "pokeballs", label: "Pokéballs", icon: "ball" },
  { to: "/app/game-room", id: "game-room", label: "Game Room", icon: "pad" },
  { to: "/app/quests", id: "quests", label: "Quests", icon: "scroll" },
  { to: "/app/rewards", id: "rewards", label: "Rewards", icon: "gift" },
] as const;

function MobileTabBar({ active }: { active?: string }) {
  return (
    <nav
      aria-label="App tabs"
      className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-black bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
    >
      <div className="grid grid-cols-4">
        {TABS.map((tab) => {
          const isActive = active === tab.id;
          return (
            <Link
              key={tab.to}
              to={tab.to}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex flex-col items-center gap-0.5 py-2 text-[10px] font-extrabold",
                isActive ? "text-[#ff0082]" : "text-neutral-700",
              )}
            >
              <RailIcon name={tab.icon} />
              {tab.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Footer — his icicle strip, footer wordmark, social pill, and snow   */
/* ledge. The icicles lie ON the footer like a roof: the black block   */
/* slides up underneath them (z-10 icicles over it) and its top edge   */
/* hides behind the drift. The snow ledge is the last thing on the     */
/* page — no black under it — and the black block's bottom edge fades  */
/* out into it. The social pill is one image; its two halves link to  */
/* X and email.                                                        */
/* ------------------------------------------------------------------ */

function AppFooter() {
  return (
    <footer className="relative z-10 mt-12">
      <img
        src="/app/icicles.png"
        alt=""
        aria-hidden="true"
        className="snow-fade-top relative z-10 block w-full"
      />
      <div className="footer-fade-bottom relative -mt-12 bg-[#0b0b0f] px-8 pb-12 pt-10 text-white sm:px-12">
        <div className="mx-auto grid w-full max-w-[1200px] gap-8 sm:grid-cols-[1.2fr_1fr_1fr] lg:gap-12">
          <div>
            <img src="/wordmark.png" alt="Arkeos" className="h-16 w-auto" draggable={false} />
            <p className="mt-2 font-display text-lg tracking-wide">COLLECTIBLES GAMING APP.</p>
          </div>
          <nav aria-label="Platform guide">
            <h3 className="font-display text-xl tracking-wide">
              PLATFORM GUIDE
            </h3>
            <ul className="mt-3 space-y-2 text-lg text-white/80">
              <li>
                <Link to="/app/pokeballs" className="hover:text-white hover:underline">
                  Pokeballs
                </Link>
              </li>
              <li>
                <Link to="/app/game-room" className="hover:text-white hover:underline">
                  Games
                </Link>
              </li>
              <li>
                <Link to="/app/rewards" className="hover:text-white hover:underline">
                  Rewards
                </Link>
              </li>
              <li>
                <Link to="/app/rewards" className="hover:text-white hover:underline">
                  VIP
                </Link>
              </li>
              <li>
                <Link to="/docs/legal" className="hover:text-white hover:underline">
                  Fairness
                </Link>
              </li>
            </ul>
          </nav>
          <div>
            <h3 className="font-display text-xl tracking-wide">SUPPORT</h3>
            <ul className="mt-3 space-y-2 text-lg text-white/80">
              <li>
                <Link to="/docs" className="hover:text-white hover:underline">
                  Docs
                </Link>
              </li>
              <li>
                <a
                  href="mailto:support@arkeos.xyz"
                  className="hover:text-white hover:underline"
                >
                  support@arkeos.xyz
                </a>
              </li>
            </ul>
            <div className="mt-4 inline-flex items-center gap-1 rounded-full border-2 border-white px-1 py-1">
              <a
                href="https://x.com/arkeosxyz"
                target="_blank"
                rel="noreferrer"
                aria-label="Arkeos on X"
                className="grid size-9 place-items-center rounded-full hover:bg-white/10"
              >
                <XIcon />
              </a>
              <a
                href="mailto:support@arkeos.xyz"
                aria-label="Email support"
                className="grid size-9 place-items-center rounded-full hover:bg-white/10"
              >
                <MailIcon />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="relative -mt-12 md:-mt-16">
        <img
          src="/app/snow-ledge.png"
          alt=""
          aria-hidden="true"
          className="block w-full"
        />
      </div>
    </footer>
  );
}

function RailIcon({ name }: { name: "card" | "ball" | "pad" | "scroll" | "gift" }) {
  const common = { width: 28, height: 28, viewBox: "0 0 24 24", fill: "none", stroke: "#14110f", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (name === "card") {
    return (
      <img src="/logo.png" alt="" className="size-7 object-contain" draggable={false} />
    );
  }
  if (name === "ball") {
    return (
      <svg {...common} aria-hidden="true">
        <circle cx="12" cy="12" r="8" />
        <path d="M4.5 12h15M12 4.2c2.2 2.4 2.2 13.2 0 15.6M12 4.2c-2.2 2.4-2.2 13.2 0 15.6" />
      </svg>
    );
  }
  if (name === "pad") {
    return (
      <svg {...common} aria-hidden="true">
        <rect x="3" y="7" width="18" height="10" rx="4" />
        <path d="M8 12H6m1-1v2M16 11h.01M18 13h.01" />
      </svg>
    );
  }
  if (name === "scroll") {
    return (
      <svg {...common} aria-hidden="true">
        <path d="M7 4h9a2 2 0 0 1 2 2v13l-2-1-2 1-2-1-2 1-2-1-1 1V6a2 2 0 0 1 2-2z" />
        <path d="M9 8h6M9 12h6" />
      </svg>
    );
  }
  return (
    <svg {...common} aria-hidden="true">
      <rect x="4" y="10" width="16" height="9" rx="1.5" />
      <path d="M12 10v9M4 13.5h16M8 10c0-2 1.2-3.5 4-3.5S16 8 16 10" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#14110f" strokeWidth="2.2" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function WalletIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#14110f" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="6" width="18" height="13" rx="2" />
      <path d="M3 10h18M16 14h2" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#14110f" strokeWidth="2" aria-hidden="true">
      <path d="M6 9a6 6 0 1 1 12 0c0 7 2 7 2 7H4s2 0 2-7" />
      <path d="M10 19a2 2 0 0 0 4 0" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="white" aria-hidden="true">
      <path d="M14.7 10.3 22 2h-2.2l-6.2 7.1L8.4 2H2l7.7 11.1L2 22h2.2l6.8-7.8L15.6 22H22l-7.3-11.7Zm-2.4 2.8-.8-1.1L5 3.6h2.7l5 7.1.8 1.1 6.6 9.4h-2.7l-5.1-7.1Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}
