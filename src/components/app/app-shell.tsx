import { Link } from "@tanstack/react-router";
import {
  Bell,
  Gamepad2,
  Gift,
  Mail,
  ScrollText,
  Search,
  Wallet,
} from "lucide-react";
import type { ReactNode } from "react";
import { MOCK_USER } from "@/lib/app/mock-data";
import { IconX } from "@/components/icons";
import { cn } from "@/lib/utils";
import {
  GiftBox,
  Icicles,
  LogoMark,
  PokeballMini,
  Snowflake,
} from "./art";

export type AppTheme = "christmas" | "game-room" | "blackjack" | "default";

/**
 * THEME LAYER
 * One prop swaps the whole look. Seasonal themes live here as background
 * variants (`app-bg-christmas`, `app-bg-game-room`, ... in styles.css) —
 * Christmas now, the normal theme after winter, and a new season is a new
 * variant + one prop change, not a rebuild. Each page picks its own theme:
 * home = Christmas, Game Room hub = game-room, each game subpage = its game.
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
      <div className="relative z-10 mx-auto flex w-full max-w-6xl items-start gap-4 px-3 pt-4 sm:px-5">
        <IconRail active={active} />
        <main className="min-w-0 flex-1 pb-28 md:pb-12">{children}</main>
      </div>
      <AppFooter />
      <MobileTabBar active={active} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Fixed per-page background — stays put, content scrolls over it       */
/* ------------------------------------------------------------------ */

function AppBackground({ theme }: { theme: AppTheme }) {
  return (
    <div aria-hidden="true" className={cn("app-bg", `app-bg-${theme}`)}>
      {theme === "christmas" ? (
        <>
          <ChristmasSky />
          <Snowfall />
        </>
      ) : null}
    </div>
  );
}

function ChristmasSky() {
  const trees = [40, 150, 270, 420, 620, 800, 940, 1090];
  return (
    <svg
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMax slice"
      className="absolute inset-0 h-full w-full"
    >
      <g fill="#071733" opacity="0.85">
        {trees.map((x, i) => (
          <g key={i}>
            <polygon points={`${x},800 ${x + 26},700 ${x + 52},800`} />
            <polygon points={`${x + 8},716 ${x + 26},640 ${x + 44},716`} />
            <polygon points={`${x + 14},660 ${x + 26},600 ${x + 38},660`} />
          </g>
        ))}
      </g>
      <path
        d="M0 770 Q300 740 620 768 T1200 762 V800 H0 Z"
        fill="#e0f2fe"
        opacity="0.9"
      />
    </svg>
  );
}

const FLAKES = [
  { left: "6%", size: 14, dur: "14s", delay: "0s" },
  { left: "18%", size: 10, dur: "18s", delay: "4s" },
  { left: "31%", size: 16, dur: "12s", delay: "2s" },
  { left: "44%", size: 9, dur: "20s", delay: "7s" },
  { left: "57%", size: 13, dur: "15s", delay: "1s" },
  { left: "69%", size: 10, dur: "17s", delay: "5s" },
  { left: "82%", size: 15, dur: "13s", delay: "3s" },
  { left: "93%", size: 9, dur: "19s", delay: "8s" },
];

function Snowfall() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {FLAKES.map((f, i) => (
        <Snowflake
          key={i}
          className="app-snowflake text-white/70"
          style={{
            left: f.left,
            width: f.size,
            height: f.size,
            animationDuration: f.dur,
            animationDelay: f.delay,
          }}
        />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Top bar                                                             */
/* ------------------------------------------------------------------ */

function TopBar() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-black/60 bg-[#0a1a3d]/85 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-3 px-3 sm:px-5">
        <Link
          to="/app"
          className="flex shrink-0 items-center gap-2 text-white"
          aria-label="Arkeos home"
        >
          <LogoMark className="size-9 text-white" />
          <span className="headline-pop font-display text-[1.7rem] leading-none sm:text-3xl">
            Arkeos
          </span>
        </Link>
        <label className="mx-auto hidden w-full max-w-md items-center gap-2 rounded-pill border-2 border-black bg-white px-4 py-2 sm:flex">
          <Search className="size-4 shrink-0 text-neutral-500" />
          <input
            placeholder="Search"
            aria-label="Search"
            className="w-full bg-transparent text-sm font-bold outline-none placeholder:text-neutral-500"
          />
        </label>
        <div className="ml-auto flex items-center gap-2 sm:ml-0">
          <button
            type="button"
            className="flex items-center gap-2 rounded-pill border-2 border-black bg-white px-3 py-2 text-sm font-extrabold"
            aria-label="Wallet balance"
          >
            <Wallet className="size-4" />
            $
            {MOCK_USER.walletUsdc.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </button>
          <button
            type="button"
            className="relative grid size-10 shrink-0 place-items-center rounded-full border-2 border-black bg-[#ff0082] text-white"
            aria-label="Notifications"
          >
            <Bell className="size-5" />
            <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full border-2 border-black bg-[#ff3b30] text-[10px] font-extrabold">
              {MOCK_USER.notifications}
            </span>
          </button>
          <button
            type="button"
            className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-black bg-gradient-to-br from-[#fab416] to-[#ff0082] font-display text-lg text-white"
            aria-label="Profile"
          >
            A
          </button>
        </div>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Desktop icon rail (left) + mobile 4-tab bar (bottom)                */
/* ------------------------------------------------------------------ */

const RAIL = [
  { to: "/app", label: "Home", kind: "mark" },
  { to: "/app/pokeballs", label: "Pokéballs", kind: "ball" },
  { to: "/app/game-room", label: "Game Room", kind: "pad" },
  { to: "/app/quests", label: "Quests", kind: "scroll" },
  { to: "/app/rewards", label: "Rewards", kind: "gift" },
] as const;

function RailIcon({ kind }: { kind: (typeof RAIL)[number]["kind"] }) {
  switch (kind) {
    case "mark":
      return <LogoMark className="size-6" />;
    case "ball":
      return <PokeballMini className="size-6" />;
    case "pad":
      return <Gamepad2 className="size-6" />;
    case "scroll":
      return <ScrollText className="size-6" />;
    case "gift":
      return <Gift className="size-6" />;
  }
}

function IconRail({ active }: { active?: string }) {
  return (
    <nav
      aria-label="App sections"
      className="sticky top-24 hidden h-fit flex-col items-center gap-1 rounded-full border-2 border-black bg-white/95 p-2 shadow-[4px_4px_0_rgb(20_17_15/0.2)] md:flex"
    >
      {RAIL.map((item) => {
        const id = item.to === "/app" ? "home" : item.to.replace("/app/", "");
        const isActive = active === id;
        return (
          <Link
            key={item.to}
            to={item.to}
            title={item.label}
            aria-label={item.label}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "grid size-11 place-items-center rounded-full transition-colors",
              isActive
                ? "bg-[#ff0082] text-white"
                : "text-neutral-800 hover:bg-neutral-100",
            )}
          >
            <RailIcon kind={item.kind} />
          </Link>
        );
      })}
    </nav>
  );
}

const TABS = [
  {
    to: "/app/pokeballs",
    id: "pokeballs",
    label: "Pokéballs",
    icon: <PokeballMini className="size-6" />,
  },
  {
    to: "/app/game-room",
    id: "game-room",
    label: "Game Room",
    icon: <Gamepad2 className="size-6" />,
  },
  {
    to: "/app/quests",
    id: "quests",
    label: "Quests",
    icon: (
      <span className="grid size-6 place-items-center rounded-full bg-[#fab416] font-display text-base leading-none text-black ring-2 ring-black">
        !
      </span>
    ),
  },
  {
    to: "/app/rewards",
    id: "rewards",
    label: "Rewards",
    icon: <Gift className="size-6" />,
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
              {tab.icon}
              {tab.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

function AppFooter() {
  return (
    <footer className="relative z-10 mt-12">
      <Icicles className="block h-10 w-full text-white" />
      <div className="bg-[#0b0b0f] px-4 pb-28 pt-4 text-white md:pb-10">
        <div className="mx-auto grid w-full max-w-6xl gap-8 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <LogoMark className="size-9 text-white" />
              <span className="headline-pop font-display text-3xl leading-none">
                Arkeos
              </span>
            </div>
            <p className="mt-3 font-display text-sm tracking-wide">
              COLLECTIBLES GAMING APP.
            </p>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-white/60">
              Preview build — demo data only. No real rips, bets, or payouts
              yet.
            </p>
          </div>
          <nav aria-label="Platform guide">
            <h3 className="font-display text-sm tracking-wide">
              PLATFORM GUIDE
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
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
            <h3 className="font-display text-sm tracking-wide">SUPPORT</h3>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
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
            <div className="mt-4 flex gap-2">
              <a
                href="https://x.com/arkeosxyz"
                target="_blank"
                rel="noreferrer"
                aria-label="Arkeos on X"
                className="grid size-9 place-items-center rounded-full border border-white/40 text-white hover:bg-white/10"
              >
                <IconX className="size-4" />
              </a>
              <a
                href="mailto:support@arkeos.xyz"
                aria-label="Email support"
                className="grid size-9 place-items-center rounded-full border border-white/40 text-white hover:bg-white/10"
              >
                <Mail className="size-4" />
              </a>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-10 flex max-w-6xl items-end justify-between">
          <GiftBox className="w-20 sm:w-28" body="#ff0082" ribbon="#fab416" />
          <GiftBox className="w-16 sm:w-20" body="#fab416" ribbon="#ff0082" />
        </div>
      </div>
    </footer>
  );
}
