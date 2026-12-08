import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { POKEBALLS } from "@/lib/app/mock-data";

/**
 * Home page — fidelity rebuild (Dec 8).
 *
 * Every visual is one of the user's own assets (public/app/*), used as-is.
 * No redrawn SVGs, no generated art. Composite images (hero, VIP bar,
 * banners, quest/raffle cards) carry their own text baked in.
 * Live text is Borsok (display) / Nunito (body) with the thick black
 * outline from the mockup; the ">" chevron is a literal Borsok glyph.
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
      <HeroBanner />
      <VipProgress />
      <ContinuePlaying />
      <PokeballsRow />
      <GameRoomBanners />
      <QuestsAndRaffles />
    </div>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="headline-pop font-display text-2xl sm:text-3xl">
      {children}
    </h2>
  );
}

/**
 * The ">" chevron. Borsok's own ">" glyph is small and thin next to its
 * chunky letters (measured in the font: ~60% of cap height), which is why
 * the first rebuild rendered a small chevron. Scale it to 1.5em so it
 * reads as big and bold as the title text — still the Borsok glyph,
 * just sized up like the mockup.
 */
function Chev() {
  return (
    <span aria-hidden="true" className="ml-1 inline-block text-[1.5em] leading-none">
      {">"}
    </span>
  );
}

/** Rounded black-outlined frame for the user's composite images. */
function ImgFrame({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  return (
    <div className="overflow-hidden rounded-[2rem] border-2 border-black shadow-[5px_5px_0_rgb(20_17_15/0.25)]">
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
/* VIP progress — the image carries the bar, 55%, and 90,000/150,000   */
/* baked in. His design is the source of truth; do not recompute.      */
/* ------------------------------------------------------------------ */

function VipProgress() {
  return (
    <section aria-label="VIP progress">
      <SectionTitle>VIP PROGRESS</SectionTitle>
      <div className="mt-3">
        <ImgFrame
          src="/app/vip-progress.png"
          alt="Your rank: Phoenix. Next rank: Dragon. 55 percent, 90,000 of 150,000 XP."
        />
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
          CONTINUE PLAYING <Chev />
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
/* ------------------------------------------------------------------ */

function PokeballsRow() {
  const row = POKEBALLS.filter((b) => b.id !== "royal");
  return (
    <section aria-label="Pokéballs">
      <Link to="/app/pokeballs" className="group inline-block">
        <h2 className="headline-pop font-display text-2xl transition-transform group-hover:translate-x-1 sm:text-3xl">
          POKEBALLS <Chev />
        </h2>
      </Link>
      <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
        {row.map((ball) => (
          <Link
            key={ball.id}
            to="/app/pokeballs"
            className="group flex flex-col items-center gap-3"
          >
            <img
              src={BALL_IMG[ball.art]}
              alt={`${ball.name} Pokéball — $${ball.price}`}
              className="w-40 transition-transform duration-150 group-hover:scale-105 group-active:scale-95 sm:w-48"
            />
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
          GAME ROOM <Chev />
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
/* Quests + Raffles — composite cards, used as-is.                     */
/* ------------------------------------------------------------------ */

function QuestsAndRaffles() {
  return (
    <section
      className="grid items-start gap-4 md:grid-cols-2"
      aria-label="Quests and raffles"
    >
      <Link
        to="/app/quests"
        className="block transition-transform hover:scale-[1.01]"
      >
        <img
          src="/app/quests-card.png"
          alt="Quests: Pull a Water Type, Bust or Glory, Called It — each pays 500 XP plus 1 raffle ticket"
          className="block w-full"
        />
      </Link>
      <Link
        to="/app/rewards"
        className="block transition-transform hover:scale-[1.01]"
      >
        <img
          src="/app/raffles-card.png"
          alt="Raffles: December Grail Raffle, draws December 31 — enter now"
          className="block w-full"
        />
      </Link>
    </section>
  );
}
