/**
 * Mock data for the /app preview slice.
 *
 * Nothing here is real: no wallet connection, no rips, no bets, no payouts.
 * These objects are stand-ins so the UI can be built and reviewed; real data
 * replaces them when the CC API + auth layers land (build step 1).
 */

export type TierName = "Unicorn" | "Phoenix" | "Dragon" | "Griffin" | "Leviathan";

export const TIERS: { name: TierName; xp: number }[] = [
  { name: "Unicorn", xp: 0 },
  { name: "Phoenix", xp: 25_000 },
  { name: "Dragon", xp: 150_000 },
  { name: "Griffin", xp: 500_000 },
  { name: "Leviathan", xp: 2_000_000 },
];

/** Settled Dec 6 — matches Notion Rewards/Quests/Overview. */
export const XP_SOURCES = {
  dailyQuest: 500,
  monthlyQuest: 20_000,
  ripPerDollar: 25,
  gamePlayed: 125,
  gameWin: 500,
} as const;

export const MOCK_USER = {
  name: "Arkeos",
  walletUsdc: 2375.81,
  /** Total XP — mid-Phoenix in the mockup. */
  xpTotal: 90_000,
  cashbackPendingUsdc: 18.42,
  streakDays: 6,
  raffleTickets: 12,
  notifications: 1,
} as const;

/** Current tier, next tier, and % progress inside the current tier band. */
export function tierProgress(xpTotal: number) {
  let current = TIERS[0];
  let next = TIERS[1];
  for (let i = 0; i < TIERS.length; i++) {
    if (xpTotal >= TIERS[i].xp) {
      current = TIERS[i];
      next = TIERS[i + 1] ?? TIERS[i];
    }
  }
  const span = next.xp - current.xp;
  const pct =
    span > 0
      ? Math.min(100, Math.max(0, ((xpTotal - current.xp) / span) * 100))
      : 100;
  return { current, next, pct: Math.round(pct) };
}

export const POKEBALLS = [
  { id: "nova", name: "Nova", price: 25, art: "nova" },
  { id: "radiant", name: "Radiant", price: 50, art: "radiant" },
  { id: "inferno", name: "Inferno", price: 100, art: "inferno" },
  { id: "luxe", name: "Luxe", price: 250, art: "luxe" },
  /** Royal exists — it just doesn't fit the home row; it lives on the Pokéballs page. */
  { id: "royal", name: "Royal", price: 500, art: "royal" },
] as const;

export type PokeballArt = (typeof POKEBALLS)[number]["art"];

export const DAILY_QUESTS = [
  {
    id: "water-type",
    title: "PULL A WATER TYPE",
    bar: "blue",
    hint: "Pull a Water-type slab",
  },
  {
    id: "bust-or-glory",
    title: "BUST OR GLORY",
    bar: "pink",
    hint: "Win Pokémon Blackjack within 10 HP of the target",
  },
  {
    id: "called-it",
    title: "CALLED IT",
    bar: "green",
    hint: "Hit an Energy Call or Call the Grade on a rip",
  },
] as const;

export const CONTINUE_PLAYING = {
  game: "Pokémon Blackjack",
  detail: "2 slabs in play · HP 312 / 400",
} as const;

export const RAFFLE = {
  name: "December Grail Raffle",
  draw: "Draws Dec 31",
  tickets: 12,
} as const;
