import { Link } from "@tanstack/react-router";
import { ChevronRight, Ticket } from "lucide-react";
import {
  CONTINUE_PLAYING,
  DAILY_QUESTS,
  MOCK_USER,
  POKEBALLS,
  RAFFLE,
  tierProgress,
} from "@/lib/app/mock-data";
import { cn } from "@/lib/utils";
import {
  ChristmasScene,
  DragonMark,
  PhoenixMark,
  PokeballArt,
  SlabCard,
  XpGem,
} from "./art";

export function HomePage() {
  return (
    <div className="flex flex-col gap-8 sm:gap-10">
      <HeroBanner />
      <VipProgress />
      <ContinuePlaying />
      <PokeballsRow />
      <GameRoomBanners />
      <QuestsAndRaffles />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function HeroBanner() {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border-2 border-black shadow-[5px_5px_0_rgb(20_17_15/0.25)]">
      <div className="relative aspect-[16/10] w-full sm:aspect-[21/8]">
        <ChristmasScene className="absolute inset-0" />
      </div>
      <div className="absolute inset-0 flex flex-col justify-center px-5 py-6 sm:px-10">
        <h1 className="headline-pop font-display text-[1.9rem] leading-[1.05] sm:text-5xl lg:text-6xl">
          ENTER THE GAME ROOM...
        </h1>
        <p className="subtext-outline mt-3 max-w-md font-display text-sm leading-snug sm:text-xl">
          BATTLE AND PLAY GAMES WITH YOUR SLABS, TO WIN USDC.
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* VIP progress                                                        */
/* ------------------------------------------------------------------ */

function VipProgress() {
  const { current, next, pct } = tierProgress(MOCK_USER.xpTotal);
  return (
    <section aria-label="VIP progress">
      <h2 className="headline-pop font-display text-2xl sm:text-3xl">
        VIP PROGRESS
      </h2>
      <div className="app-card mt-3 px-4 py-4 sm:px-6">
        <div className="flex items-baseline justify-between gap-2 font-display text-sm sm:text-lg">
          <span>
            YOUR RANK:{" "}
            <span className="text-[#e11d48]">{current.name.toUpperCase()}</span>
          </span>
          <span className="text-right">
            NEXT RANK:{" "}
            <span className="text-[#2563eb]">{next.name.toUpperCase()}</span>
          </span>
        </div>
        <div className="mt-3 flex items-center gap-2 sm:gap-3">
          <PhoenixMark className="size-8 shrink-0 sm:size-10" />
          <span className="font-display text-xl sm:text-2xl">{pct}%</span>
          <div
            className="relative h-6 flex-1 overflow-hidden rounded-full border-2 border-black bg-white sm:h-7"
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${MOCK_USER.xpTotal.toLocaleString()} XP toward ${next.name}`}
          >
            <div
              className="app-candy h-full"
              style={{ width: `${pct}%` }}
            />
            <span
              className="absolute top-1/2 size-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-black bg-[#e11d48] sm:size-7"
              style={{ left: `${pct}%` }}
            />
          </div>
          <DragonMark className="size-8 shrink-0 sm:size-10" />
        </div>
        <div className="mt-2 flex items-center justify-between text-sm font-extrabold">
          <span className="flex items-center gap-1.5">
            {MOCK_USER.xpTotal.toLocaleString()} <XpGem className="size-4" />
          </span>
          <span className="flex items-center gap-1.5">
            {next.xp.toLocaleString()} <XpGem className="size-4" />
          </span>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Continue playing                                                   */
/* ------------------------------------------------------------------ */

function ContinuePlaying() {
  return (
    <section aria-label="Continue playing">
      <Link to="/app/game-room" className="group block">
        <h2 className="headline-pop font-display text-2xl transition-transform group-hover:translate-x-1 sm:text-3xl">
          CONTINUE PLAYING <ChevronRight className="inline size-7 -translate-y-0.5" />
        </h2>
        <div className="relative mt-3 overflow-hidden rounded-[2rem] border-2 border-black bg-gradient-to-r from-[#1a1a2e] via-[#2d1b4e] to-[#0f2027] shadow-[5px_5px_0_rgb(20_17_15/0.25)]">
          <div className="flex items-center gap-4 px-4 py-4 sm:gap-6 sm:px-8">
            <div className="flex -space-x-3">
              <SlabCard tone="water" name="Lugia" className="w-16 rotate-[-6deg] sm:w-20" />
              <SlabCard tone="electric" name="Pikachu" className="w-16 rotate-[4deg] sm:w-20" />
            </div>
            <div className="min-w-0">
              <p className="font-display text-2xl leading-none text-[#facc15] [text-shadow:0.06em_0.06em_0_#14110f] sm:text-4xl">
                POKÉMON
                <br />
                BLACKJACK
              </p>
              <p className="mt-2 text-xs font-bold text-white/75 sm:text-sm">
                {CONTINUE_PLAYING.detail}
              </p>
            </div>
          </div>
        </div>
      </Link>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Pokéballs row                                                       */
/* ------------------------------------------------------------------ */

function PokeballsRow() {
  const row = POKEBALLS.filter((b) => b.id !== "royal");
  return (
    <section aria-label="Pokéballs">
      <Link to="/app/pokeballs" className="group inline-block">
        <h2 className="headline-pop font-display text-2xl transition-transform group-hover:translate-x-1 sm:text-3xl">
          POKEBALLS <ChevronRight className="inline size-7 -translate-y-0.5" />
        </h2>
      </Link>
      <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
        {row.map((ball) => (
          <Link
            key={ball.id}
            to="/app/pokeballs"
            className="group flex flex-col items-center gap-3"
          >
            <div className="w-28 transition-transform duration-150 group-hover:scale-105 group-active:scale-95 sm:w-36">
              <PokeballArt variant={ball.art} />
            </div>
            <span className="rounded-pill border-2 border-black bg-white px-4 py-1.5 font-display text-sm shadow-[3px_3px_0_#14110f] sm:text-base">
              {ball.name.toUpperCase()} {ball.price}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Game Room banners                                                   */
/* ------------------------------------------------------------------ */

function GameRoomBanners() {
  return (
    <section aria-label="Game Room">
      <Link to="/app/game-room" className="group inline-block">
        <h2 className="headline-pop font-display text-2xl transition-transform group-hover:translate-x-1 sm:text-3xl">
          GAME ROOM <ChevronRight className="inline size-7 -translate-y-0.5" />
        </h2>
      </Link>
      <div className="mt-4 flex flex-col gap-4">
        <Link
          to="/app/game-room"
          className="group relative block overflow-hidden rounded-[2rem] border-2 border-black bg-gradient-to-r from-[#f97316] via-[#facc15] to-[#ef4444] shadow-[5px_5px_0_rgb(20_17_15/0.25)]"
        >
          <div className="flex items-center gap-4 px-4 py-5 sm:gap-8 sm:px-8">
            <SlabCard
              tone="fire"
              name="Charizard"
              className="hidden w-20 rotate-[-6deg] sm:block"
            />
            <span
              className="app-pixel text-3xl font-black tracking-wide sm:text-5xl"
              aria-label="Energy Call"
            >
              {"ENERGY CALL".split("").map((ch, i) => (
                <span
                  key={i}
                  className={cn(
                    "inline-block",
                    [
                      "text-[#a855f7]", "text-[#3b82f6]", "text-[#22c55e]",
                      "text-[#eab308]", "text-[#f97316]", "text-[#ef4444]",
                    ][i % 6],
                  )}
                  style={{ textShadow: "0.08em 0.08em 0 #14110f, -0.04em -0.04em 0 #fff" }}
                >
                  {ch === " " ? "\u00A0" : ch}
                </span>
              ))}
            </span>
          </div>
        </Link>
        <Link
          to="/app/game-room"
          className="group relative block overflow-hidden rounded-[2rem] border-2 border-black bg-gradient-to-r from-[#1a1a2e] via-[#2d1b4e] to-[#0f2027] shadow-[5px_5px_0_rgb(20_17_15/0.25)]"
        >
          <div className="flex items-center gap-4 px-4 py-5 sm:gap-8 sm:px-8">
            <div className="flex -space-x-3">
              <SlabCard tone="water" name="Lugia" className="w-16 rotate-[-6deg] sm:w-20" />
              <SlabCard tone="electric" name="Pikachu" className="w-16 rotate-[4deg] sm:w-20" />
            </div>
            <span className="font-display text-3xl leading-none text-[#facc15] [text-shadow:0.06em_0.06em_0_#14110f] sm:text-5xl">
              POKÉMON
              <br />
              BLACKJACK
            </span>
          </div>
        </Link>
        <Link
          to="/app/game-room"
          className="group relative block overflow-hidden rounded-[2rem] border-2 border-black bg-gradient-to-r from-[#7dd3fc] via-[#38bdf8] to-[#0ea5e9] shadow-[5px_5px_0_rgb(20_17_15/0.25)]"
        >
          <div className="flex items-center gap-4 px-4 py-5 sm:gap-8 sm:px-8">
            <div className="flex -space-x-3">
              <SlabCard tone="water" name="Vaporeon" className="w-16 rotate-[-6deg] sm:w-20" />
              <SlabCard tone="psychic" name="Mewtwo" className="w-16 rotate-[4deg] sm:w-20" />
            </div>
            <span className="font-display text-3xl italic leading-none text-[#0284c7] [text-shadow:0.05em_0.05em_0_#fff] sm:text-5xl">
              SLAB BATTLES
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Quests + Raffles                                                    */
/* ------------------------------------------------------------------ */

const QUEST_BAR: Record<string, string> = {
  blue: "bg-[#1e9bff]",
  pink: "bg-[#ff0082]",
  green: "bg-[#22c55e]",
};

function QuestsAndRaffles() {
  return (
    <section className="grid gap-4 md:grid-cols-2" aria-label="Quests and raffles">
      <div className="app-card p-4 sm:p-5">
        <Link to="/app/quests" className="group inline-block">
          <h2 className="font-display text-2xl transition-transform group-hover:translate-x-1">
            QUESTS <ChevronRight className="inline size-6 -translate-y-0.5" />
          </h2>
        </Link>
        <div className="mt-4 flex flex-col gap-3">
          {DAILY_QUESTS.map((quest) => (
            <div
              key={quest.id}
              className="flex items-center gap-2"
              title={`${quest.hint} — 500 XP + 1 raffle ticket`}
            >
              <div
                className={cn(
                  "flex h-12 flex-1 items-center rounded-full border-2 border-black px-4",
                  QUEST_BAR[quest.bar],
                )}
              >
                <span className="truncate font-display text-sm text-white [text-shadow:0.07em_0.07em_0_#14110f] sm:text-base">
                  {quest.title}
                </span>
              </div>
              <span className="grid size-9 shrink-0 place-items-center rounded-full border-2 border-black bg-white sm:size-10">
                <Ticket className="size-5" />
              </span>
              <span className="grid size-9 shrink-0 place-items-center rounded-full border-2 border-black bg-white sm:size-10">
                <XpGem className="size-5" />
              </span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs font-bold text-neutral-500">
          Each quest pays 500 XP + 1 raffle ticket.
        </p>
      </div>

      <Link
        to="/app/rewards"
        className="group relative block overflow-hidden rounded-[1.5rem] border-2 border-black bg-gradient-to-br from-[#e9d5ff] via-[#c4b5fd] to-[#a78bfa] shadow-[5px_5px_0_rgb(20_17_15/0.18)]"
      >
        <div className="relative p-4 sm:p-5">
          <h2 className="font-display text-2xl text-white [text-shadow:0.07em_0.07em_0_#14110f]">
            RAFFLES <ChevronRight className="inline size-6 -translate-y-0.5" />
          </h2>
          <p className="mt-1 text-sm font-extrabold text-white [text-shadow:0.05em_0.05em_0_#14110f]">
            {RAFFLE.name} · {RAFFLE.draw}
          </p>
          <div className="mt-3 flex items-end justify-between gap-2">
            <div className="flex -space-x-2">
              <SlabCard tone="electric" name="Pikachu" className="w-16 rotate-[-8deg] sm:w-20" />
              <SlabCard tone="psychic" name="Mewtwo" className="w-16 rotate-[6deg] sm:w-20" />
            </div>
            <span className="rounded-pill border-2 border-black bg-[#ff0082] px-5 py-2 font-display text-sm text-white shadow-[3px_3px_0_#14110f] transition-transform group-hover:scale-105 sm:text-base">
              ENTER NOW
            </span>
          </div>
          <p className="mt-3 text-xs font-bold text-white/90">
            You hold {RAFFLE.tickets} tickets.
          </p>
        </div>
      </Link>
    </section>
  );
}
