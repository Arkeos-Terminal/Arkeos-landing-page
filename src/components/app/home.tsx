import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { POKEBALLS } from "@/lib/app/mock-data";

/**
 * Home page — fidelity rebuild (Dec 8).
 *
 * Every visual is one of the user's own assets (public/app/*), used as-is.
 * No redrawn SVGs, no generated art. Composite images (hero, VIP bar,
 * banners) carry their own text baked in; the Quests and Raffles cards
 * are rebuilt as native components (Dec 8) so their rows and the ENTER
 * NOW button are hoverable — the reward icons and raffles artwork are
 * still his art, cropped from his cards.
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
    <div className="overflow-hidden rounded-[2rem] shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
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
              {`${ball.name.toUpperCase()} $${ball.price}`}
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
/* and the ENTER NOW button are hoverable and the text is crisp. The   */
/* reward icons are his art, cropped from his quests card; the raffles */
/* artwork is his card with the header and the baked-in button removed */
/* (the live header + button replace them). Both cards share one grid  */
/* row, so they are always the same height.                           */
/* ------------------------------------------------------------------ */

const QUESTS = [
  { name: "PULL A WATER TYPE", bg: "#0d99ff" },
  { name: "BUST OR GLORY", bg: "#ff0082" },
  { name: "CALLED IT", bg: "#39cb08" },
] as const;

function QuestsAndRaffles() {
  return (
    <section
      className="grid items-stretch gap-4 md:grid-cols-2"
      aria-label="Quests and raffles"
    >
      <QuestsCard />
      <RafflesCard />
    </section>
  );
}

function QuestsCard() {
  return (
    <div className="flex h-full flex-col rounded-[2rem] bg-[#ebebeb] p-5 shadow-[0_16px_40px_rgba(0,0,0,0.35)] sm:p-7">
      <Link to="/app/quests" className="group inline-block self-start">
        <h2 className="headline-pop font-display text-[clamp(1.5rem,2.4vw,2.5rem)] transition-transform group-hover:translate-x-1">
          QUESTS {">"}
        </h2>
      </Link>
      <div className="mt-5 flex flex-1 flex-col justify-between gap-3">
        {QUESTS.map((quest) => (
          <Link
            key={quest.name}
            to="/app/quests"
            className="group flex items-center gap-3"
          >
            <span
              className="flex flex-1 items-center gap-3 rounded-full border-2 border-black px-5 py-3 font-display text-xl text-white shadow-[3px_3px_0_#14110f] transition-all duration-150 group-hover:scale-[1.02] group-hover:brightness-110 sm:text-2xl"
              style={{ backgroundColor: quest.bg }}
            >
              <span className="headline-pop flex-1 text-center">
                {quest.name}
              </span>
              <span className="flex shrink-0 items-center gap-2">
                <img
                  src="/app/icon-ticket.png"
                  alt="1 raffle ticket"
                  className="size-10 transition-transform duration-150 group-hover:scale-110 sm:size-11"
                />
                <img
                  src="/app/icon-star.png"
                  alt="500 XP"
                  className="size-10 transition-transform duration-150 group-hover:scale-110 sm:size-11"
                />
              </span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function RafflesCard() {
  return (
    <div className="relative aspect-[613/282] h-full overflow-hidden rounded-[2rem] shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
      <img
        src="/app/raffles-art.png"
        alt="December Grail Raffle — slabs and gifts"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <Link to="/app/rewards" className="group absolute left-5 top-4">
        <h2 className="headline-pop font-display text-[clamp(1.5rem,2.4vw,2.5rem)] transition-transform group-hover:translate-x-1">
          RAFFLES {">"}
        </h2>
      </Link>
      <Link
        to="/app/rewards"
        aria-label="Enter the December Grail Raffle now"
        className="absolute transition-all duration-150 hover:scale-105 hover:brightness-110 active:scale-95"
        style={{ left: "7%", top: "58%", width: "44%", height: "27%" }}
      >
        <span className="flex h-full w-full items-center justify-center rounded-full border-2 border-black bg-[#ff0082] font-display text-xl text-white shadow-[3px_3px_0_#14110f] sm:text-2xl lg:text-3xl">
          <span className="headline-pop">ENTER NOW</span>
        </span>
      </Link>
    </div>
  );
}
