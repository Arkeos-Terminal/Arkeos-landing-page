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
      className="app-shell relative min-h-dvh bg-black text-[#1a120c]"
    >
      <AppBackground theme={theme} />
      <TopBar />
      <div className="relative z-10 mx-auto flex w-full max-w-[1840px] items-start gap-4 px-3 pt-4 sm:px-5">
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
    <header className="relative z-40 bg-[#0b1233]">
      <div className="mx-auto flex w-full max-w-[1840px] items-center gap-3 px-3 py-2 sm:px-5 sm:py-3">
        <Link
          to="/app"
          className="flex shrink-0 items-center"
          aria-label="Arkeos home"
        >
          <img
            src="/app/logo-wordmark.png"
            alt="Arkeos"
            className="h-10 w-auto sm:h-28"
          />
        </Link>
        <img
          src="/app/search-pill.png"
          alt="Search"
          className="mx-auto hidden h-[52px] w-auto sm:block lg:h-[60px]"
        />
        <div className="ml-auto flex items-center gap-2 sm:ml-0">
          <img
            src="/app/wallet-pill.png"
            alt="Wallet balance $2,375.81"
            className="h-[42px] w-auto sm:h-[60px]"
          />
          <img
            src="/app/bell.png"
            alt="Notifications, 1 unread"
            className="size-12 sm:size-14"
          />
          <img
            src="/app/avatar.png"
            alt="Profile"
            className="size-10 rounded-full border-2 border-black object-cover sm:size-14"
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
  { to: "/app", id: "home", label: "Home", center: 70 / 662 },
  { to: "/app/pokeballs", id: "pokeballs", label: "Pokéballs", center: 225 / 662 },
  { to: "/app/game-room", id: "game-room", label: "Game Room", center: 335 / 662 },
  { to: "/app/quests", id: "quests", label: "Quests", center: 455 / 662 },
  { to: "/app/rewards", id: "rewards", label: "Rewards", center: 565 / 662 },
] as const;

function IconRail({ active }: { active?: string }) {
  return (
    <nav
      aria-label="App sections"
      className="sticky top-4 hidden md:block"
    >
      <div className="relative w-[110px] overflow-hidden rounded-[50px] shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
        <img
          src="/app/icon-rail.png"
          alt=""
          aria-hidden="true"
          className="block w-full"
        />
        {RAIL.map((item) => {
          const isActive = active === item.id;
          return (
            <Link
              key={item.to}
              to={item.to}
              title={item.label}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
              className="absolute left-0 w-full"
              style={{
                top: `calc(${item.center * 100}% - 36px)`,
                height: 72,
              }}
            />
          );
        })}
      </div>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile 4-tab bar (bottom) — icons are crops of his rail image,
   so they are his art, not substitutes. Quests uses the scroll crop,
   like the desktop rail — his mockup's Quests icon is the scroll, not
   the amber "!" the assistant suggested on Dec 7. */

/** Icon centers (y, px) in the 121x662 rail image. */
const RAIL_CROP_Y = { ball: 225, pad: 335, scroll: 455, gift: 565 } as const;
const CROP_SCALE = 0.7;
const CROP_BOX = 44;

function RailCrop({ y, active }: { y: number; active?: boolean }) {
  const imgW = 121 * CROP_SCALE;
  const imgH = 662 * CROP_SCALE;
  return (
    <span
      className="block overflow-hidden rounded-full"
      style={{ width: CROP_BOX, height: CROP_BOX }}
    >
      <img
        src="/app/icon-rail.png"
        alt=""
        aria-hidden="true"
        style={{
          width: imgW,
          height: imgH,
          maxWidth: "none",
          marginLeft: -((imgW - CROP_BOX) / 2),
          marginTop: -(y * CROP_SCALE - CROP_BOX / 2),
        }}
      />
    </span>
  );
}

const TABS = [
  {
    to: "/app/pokeballs",
    id: "pokeballs",
    label: "Pokéballs",
    cropY: RAIL_CROP_Y.ball,
  },
  {
    to: "/app/game-room",
    id: "game-room",
    label: "Game Room",
    cropY: RAIL_CROP_Y.pad,
  },
  {
    to: "/app/quests",
    id: "quests",
    label: "Quests",
    cropY: RAIL_CROP_Y.scroll,
  },
  {
    to: "/app/rewards",
    id: "rewards",
    label: "Rewards",
    cropY: RAIL_CROP_Y.gift,
  },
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
              <RailCrop y={tab.cropY} active={isActive} />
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
            <img
              src="/app/footer-logo.png"
              alt="Arkeos — Collectibles Gaming App."
              className="w-[320px] max-w-full sm:w-[420px]"
            />
            <p className="mt-4 font-display text-xl tracking-wide text-white sm:text-2xl">
              COLLECTIBLES GAMING APP.
            </p>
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
            <div className="relative mt-4 w-[180px]">
              <img
                src="/app/social-pill.png"
                alt="Arkeos on X and email"
                className="block w-full"
              />
              <a
                href="https://x.com/arkeosxyz"
                target="_blank"
                rel="noreferrer"
                aria-label="Arkeos on X"
                className="absolute inset-y-0 left-0 w-1/2"
              />
              <a
                href="mailto:support@arkeos.xyz"
                aria-label="Email support"
                className="absolute inset-y-0 right-0 w-1/2"
              />
            </div>
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-md text-center text-sm leading-relaxed text-white/70">
          Preview build — demo data only. No real rips, bets, or payouts yet.
        </p>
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
