import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
  MOCK_USER,
  POKEBALLS,
  tierProgress,
} from "@/lib/app/mock-data";

/**
 * Home page — RESTART (Dec 8), rebuilt from the user's new mockup
 * (EV_Tracker PDF + PNG, Dec 8).
 *
 * What the mockup actually is (this was the root cause of the
 * "garbage" look): the winter scene covers ONLY the top — header
 * through Continue Playing. Everything below that (Pokéballs,
 * Game Room, Quests/Raffles, footer) sits on BLACK. The old build
 * put the winter scene fixed behind the whole page, so the lower
 * sections sat on bright blue sky/snow instead of black, and the
 * North Pole sign collided with content as it scrolled. The sign
 * is IN the mockup (it peeks out above the VIP card), so it is
 * back — the high-res Canva export (2560px) is the background now,
 * not the 1366px one.
 *
 * Crispness: every piece of text is real HTML (Borsok/Nunito), not
 * pixels in an image. The VIP progress card is a native component
 * (the bar width is a percentage, so it updates) — it was a static
 * image before, which is why its numbers went blurry. The hero and
 * game banners still carry their titles baked in (the only art we
 * have for them); their titles will only go fully crisp once the
 * banner art is re-exported without the baked-in text.
 *
 * Every visual is one of the user's own assets (public/app/*).
 * No redrawn SVGs, no generated art.
 */

const BALL_IMG: Record<string, string> = {
  nova: "/app/pokeball-nova.png",
  radiant: "/app/pokeball-radiant.png",
  inferno: "/app/pokeball-inferno.png",
  luxe: "/app/pokeball-luxe.png",
};

export function HomePage() {
  return (
    <div className="flex flex-col gap-8 sm:gap-10">
      {/* Top sections. The background is the landing page sunburst
          (fixed, via .app-bg-christmas) — no winter wrapper any more. */}
      <div className="relative px-0 pb-2 pt-2">
        <div className="flex flex-col gap-8 sm:gap-10">
          <HeroBanner />
          <VipProgress />
          <ContinuePlaying />
        </div>
      </div>
      <PokeballsRow />
      <GameRoomBanners />
      <QuestsAndRaffles />
    </div>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="headline-pop font-display text-[clamp(1.5rem,2.4vw,2.5rem)]">
      {children}
    </h2>
  );
}

/** Rounded frame for the user's composite images. The mockup's cards sit
 * clean on the background, so there is no hard border — but they do need
 * a soft drop shadow to ground them, or they float flat on the scene.
 * The images themselves were de-shadowed (their baked-in Canva shadow +
 * the hero/VIP hairline border were stripped), so this soft CSS shadow
 * is the only depth they get. */
function ImgFrame({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  return (
    <div className="overflow-hidden rounded-[2rem] shadow-[0_8px_20px_rgba(0,0,0,0.25)]">
      <img src={src} alt={alt} className="block w-full" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function HeroBanner() {
  return (
    <section aria-label="Enter the Game Room">
      <Link to="/app/game-room" className="block">
        <ImgFrame
          src="/app/hero.png"
          alt="Enter the Game Room — battle and play games with your slabs, to win USDC."
        />
      </Link>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* VIP progress — NATIVE now (Dec 8 restart), not a static image.     */
/*                                                                     */
/* The old card was vip-progress.png: its rank, 55%, bar and          */
/* 90,000/150,000 were baked-in pixels, so the text went blurry when  */
/* scaled and nothing could update. This rebuilds it in HTML/CSS:     */
/* the rank + next rank, the Phoenix/Dragon icons (his art), the      */
/* percentage, the candy-cane bar and the XP numbers are all live     */
/* text, so they stay crisp and the bar width follows the data.       */
/* Demo values come from mock-data (MOCK_USER.xpTotal + TIERS); the   */
/* percentage is tierProgress, so it updates when the XP does.        */
/* ------------------------------------------------------------------ */

function VipProgress() {
  const vip = tierProgress(MOCK_USER.xpTotal);
  const pct = vip.pct;
  const currentXp = MOCK_USER.xpTotal;
  const nextXp = vip.next.xp;
  return (
    <section aria-label="VIP progress">
      <SectionTitle>VIP PROGRESS</SectionTitle>
      {/* overflow-hidden is a safety net: nothing inside this card
          (notably the Dragon icon) can ever spill out onto the pink. */}
      <div className="mt-3 overflow-hidden rounded-[2rem] border-2 border-black bg-white p-5 shadow-[0_8px_20px_rgba(0,0,0,0.25)] sm:px-10 sm:py-6">
        {/* Rank row */}
        <div className="flex items-baseline justify-between gap-4">
          <p className="headline-pop-dark min-w-0 font-display text-base sm:text-xl">
            YOUR RANK: {vip.current.name.toUpperCase()}
          </p>
          <p className="headline-pop-dark min-w-0 text-right font-display text-base sm:text-xl">
            NEXT RANK: {vip.next.name.toUpperCase()}
          </p>
        </div>
        {/* Bar row: Phoenix + % + candy-cane bar + Dragon.
            The XP numbers live inside the bar's wrapper, so they sit
            exactly under the bar's ends. This is a GRID with the bar
            column as minmax(0,1fr): the bar is the only thing that
            shrinks, so the Phoenix, the % and the Dragon always keep
            their size and always stay inside the card. (A flex row
            kept letting the Dragon get pushed out to the edge.) */}
        <div className="mt-4 grid grid-cols-[auto_auto_minmax(0,1fr)_auto] items-center gap-3 sm:gap-4">
          <img
            src="/app/icon-phoenix.png"
            alt="Phoenix"
            className="size-9 shrink-0 sm:size-11"
          />
          <span className="headline-pop-dark shrink-0 font-display text-xl sm:text-2xl">
            {pct}%
          </span>
          <div className="min-w-0 flex-1">
            <div
              className="relative h-7 rounded-full border-2 border-black bg-[#e9e9e9] sm:h-9"
              role="progressbar"
              aria-valuenow={pct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`VIP progress: ${pct} percent to ${vip.next.name}`}
            >
              <div
                className="vip-candy absolute inset-y-0 left-0 rounded-full"
                style={{ width: `${pct}%` }}
              />
              <span
                className="absolute top-1/2 size-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-black bg-[#e30613] shadow-[2px_2px_0_rgba(0,0,0,0.35)] sm:size-10"
                style={{ left: `${pct}%` }}
              />
            </div>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="flex items-center gap-1.5">
                <span className="headline-pop-dark font-display text-base sm:text-xl">
                  {currentXp.toLocaleString()}
                </span>
                <img
                  src="/app/icon-xp.png"
                  alt="XP"
                  className="size-5 sm:size-6"
                />
              </span>
              <span className="flex items-center gap-1.5">
                <span className="headline-pop-dark font-display text-base sm:text-xl">
                  {nextXp.toLocaleString()}
                </span>
                <img
                  src="/app/icon-xp.png"
                  alt="XP"
                  className="size-5 sm:size-6"
                />
              </span>
            </div>
          </div>
          <img
            src="/app/icon-dragon.png"
            alt="Dragon"
            className="mr-2 size-9 shrink-0 sm:size-11"
          />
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
        <h2 className="headline-pop font-display text-[clamp(1.5rem,2.4vw,2.5rem)] transition-transform group-hover:translate-x-1">
          CONTINUE PLAYING {">"}
        </h2>
        <div className="mt-3">
          <ImgFrame
            src="/app/banner-blackjack.png"
            alt="Pokémon Blackjack — continue playing"
          />
        </div>
      </Link>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Pokéballs row — Royal lives on the Pokéballs page, not this row.    */
/* Pills match the mockup: name + number, no "$" (his design).        */
/* ------------------------------------------------------------------ */

function PokeballsRow() {
  const row = POKEBALLS.filter((b) => b.id !== "royal");
  return (
    <section aria-label="Pokéballs">
      <Link to="/app/pokeballs" className="group inline-block">
        <h2 className="headline-pop font-display text-[clamp(1.5rem,2.4vw,2.5rem)] transition-transform group-hover:translate-x-1">
          POKEBALLS {">"}
        </h2>
      </Link>
      <div className="mx-auto mt-2 grid w-full max-w-[1400px] grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-4">
        {row.map((ball) => (
          <Link
            key={ball.id}
            to="/app/pokeballs"
            className="group flex flex-col items-center gap-2"
          >
            <img
              src={BALL_IMG[ball.art]}
              alt={`${ball.name} Pokéball — $${ball.price}`}
              className="w-full max-w-[300px] transition-all duration-150 group-hover:scale-110 group-hover:drop-shadow-[0_14px_20px_rgba(0,0,0,0.45)] group-active:scale-95"
            />
            <span className="rounded-pill border-2 border-black bg-white px-7 py-3 font-display text-lg shadow-[3px_3px_0_#14110f] transition-transform group-hover:scale-105 sm:text-xl">
              {`${ball.name.toUpperCase()} ${ball.price}`}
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
        <h2 className="headline-pop font-display text-[clamp(1.5rem,2.4vw,2.5rem)] transition-transform group-hover:translate-x-1">
          GAME ROOM {">"}
        </h2>
      </Link>
      <div className="mt-4 flex flex-col gap-4">
        <Link to="/app/game-room" className="block">
          <ImgFrame src="/app/banner-energy-call.png" alt="Energy Call" />
        </Link>
        <Link to="/app/game-room" className="block">
          <ImgFrame
            src="/app/banner-blackjack.png"
            alt="Pokémon Blackjack"
          />
        </Link>
        <Link to="/app/game-room" className="block">
          <ImgFrame src="/app/banner-slab-battles.png" alt="Slab Battles" />
        </Link>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Quests + Raffles — real components, not images, so the quest rows   */
/* and the ENTER NOW button are hoverable and the text is crisp.       */
/* The mockup has the reward icons OUTSIDE the pill, snug against     */
/* it (ticket + star in their circles) — not inside the pill, and     */
/* not floating detached in the card. The pill text is left-aligned,  */
/* like the mockup. The reward icons are his art; the raffles         */
/* artwork is his card with the header and the baked-in button        */
/* removed (the live header + button replace them). Both cards share  */
/* one grid row, so they are always the same height.                  */
/* ------------------------------------------------------------------ */

const QUESTS = [
  { name: "PULL A WATER TYPE", bg: "#0d99ff" },
  { name: "BUST OR GLORY", bg: "#ff0082" },
  { name: "CALLED IT", bg: "#39cb08" },
] as const;

function QuestsAndRaffles() {
  /* Both headers sit ABOVE their cards, on the pink background, like
     every other section header (VIP PROGRESS, POKEBALLS, GAME ROOM).
     The QUESTS header used to sit inside the light-grey card, where
     its white fill vanished against the light grey and only the black
     outline showed — so it read as black while every other header
     read as white. Up here it is white on pink, like the rest. */
  return (
    <section
      className="grid gap-4 md:grid-cols-2"
      aria-label="Quests and raffles"
    >
      <div className="flex flex-col">
        <Link to="/app/quests" className="group mb-3 inline-block self-start">
          <h2 className="headline-pop font-display text-[clamp(1.5rem,2.4vw,2.5rem)] transition-transform group-hover:translate-x-1">
            QUESTS {">"}
          </h2>
        </Link>
        <QuestsCard />
      </div>
      <div className="flex flex-col">
        <Link to="/app/rewards" className="group mb-3 inline-block self-start">
          <h2 className="headline-pop font-display text-[clamp(1.5rem,2.4vw,2.5rem)] transition-transform group-hover:translate-x-1">
            RAFFLES {">"}
          </h2>
        </Link>
        <RafflesCard />
      </div>
    </section>
  );
}

function QuestsCard() {
  return (
    <div className="flex h-full flex-1 flex-col rounded-[2rem] bg-[#ebebeb] p-5 shadow-[0_8px_20px_rgba(0,0,0,0.25)] sm:p-7">
      <div className="flex flex-1 flex-col justify-between gap-3">
        {QUESTS.map((quest) => (
          <Link
            key={quest.name}
            to="/app/quests"
            className="group flex items-center gap-3"
          >
            <span
              className="flex-1 rounded-full border-2 border-black px-5 py-3.5 font-display text-xl text-white shadow-[3px_3px_0_#14110f] transition-all duration-150 group-hover:scale-[1.02] group-hover:brightness-110 sm:text-2xl"
              style={{ backgroundColor: quest.bg }}
            >
              <span className="headline-pop">{quest.name}</span>
            </span>
            <span className="flex shrink-0 items-center">
              <img
                src="/app/icon-ticket.png"
                alt="1 raffle ticket"
                className="size-10 transition-transform duration-150 group-hover:scale-110 sm:size-12"
              />
              <img
                src="/app/icon-star.png"
                alt="500 XP"
                className="-ml-2 size-10 transition-transform duration-150 group-hover:scale-110 sm:size-12"
              />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function RafflesCard() {
  return (
    <div className="relative aspect-[613/282] h-full flex-1 overflow-hidden rounded-[2rem] shadow-[0_8px_20px_rgba(0,0,0,0.25)]">
      <img
        src="/app/raffles-art.png"
        alt="December Grail Raffle — slabs and gifts"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <Link
        to="/app/rewards"
        aria-label="Enter the December Grail Raffle now"
        className="absolute transition-all duration-150 hover:scale-105 hover:brightness-110 active:scale-95"
        style={{ left: "28%", top: "64%", width: "44%", height: "20%" }}
      >
        <span className="flex h-full w-full items-center justify-center rounded-full border-2 border-black bg-[#ff0082] font-display text-xl text-white shadow-[3px_3px_0_#14110f] sm:text-2xl lg:text-3xl">
          <span className="headline-pop">ENTER NOW</span>
        </span>
      </Link>
    </div>
  );
}
