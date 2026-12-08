import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

/**
 * Home, matched to the Dec 8 mockup.
 * Art (hero, banners, pokéballs, raffle scene) stays an image.
 * Anything with its own click — ranks, the bar, quest rows, pills — is HTML.
 */

const BALLS = [
  { id: "nova", name: "NOVA", price: 25, src: "/app/pokeball-nova.png" },
  { id: "radiant", name: "RADIANT", price: 50, src: "/app/pokeball-radiant.png" },
  { id: "inferno", name: "INFERNO", price: 100, src: "/app/pokeball-inferno.png" },
  { id: "luxe", name: "LUXE", price: 250, src: "/app/pokeball-luxe.png" },
] as const;

const QUESTS = [
  { name: "PULL A WATER TYPE", bg: "#1aa0ff" },
  { name: "BUST OR GLORY", bg: "#ff2f93" },
  { name: "CALLED IT", bg: "#3dcc14" },
] as const;

export function HomePage() {
  return (
    <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-6 sm:gap-7">
      <HeroBanner />
      <VipProgress />
      <ContinuePlaying />
      <div className="mt-2 flex flex-col gap-7 rounded-[2rem] bg-black px-4 py-7 sm:px-6 sm:py-8">
        <PokeballsRow />
        <GameRoomBanners />
        <QuestsAndRaffles />
      </div>
    </div>
  );
}

function SectionLink({
  to,
  children,
}: {
  to: "/app/pokeballs" | "/app/game-room" | "/app/quests" | "/app/rewards";
  children: ReactNode;
}) {
  return (
    <Link to={to} className="group inline-flex items-center">
      <h2 className="headline-pop font-display text-[1.7rem] leading-none transition-transform group-hover:translate-x-1 sm:text-[2rem]">
        {children}
      </h2>
    </Link>
  );
}

function Art({ src, alt }: { src: string; alt: string }) {
  return (
    <img
      src={src}
      alt={alt}
      className="block w-full rounded-[1.6rem] shadow-[0_10px_24px_rgba(0,0,0,0.35)]"
      draggable={false}
    />
  );
}

function HeroBanner() {
  return (
    <section aria-label="Enter the Game Room">
      <Link to="/app/game-room" className="block transition-transform hover:scale-[1.01]">
        <Art
          src="/app/hero.png"
          alt="Enter the Game Room. Battle and play games with your slabs to win USDC."
        />
      </Link>
    </section>
  );
}

function VipProgress() {
  const pct = 55;
  return (
    <section aria-label="VIP progress">
      <h2 className="headline-pop font-display text-[1.7rem] leading-none sm:text-[2rem]">
        VIP PROGRESS
      </h2>
      <div className="mt-3 rounded-[1.7rem] bg-white px-4 py-4 shadow-[0_10px_24px_rgba(0,0,0,0.28)] sm:px-6 sm:py-5">
        <div className="flex items-start justify-between gap-3">
          <p className="font-display text-[1.15rem] leading-none text-[#14110f] sm:text-2xl">
            YOUR RANK: PHOENIX
          </p>
          <p className="text-right font-display text-[1.15rem] leading-none text-[#14110f] sm:text-2xl">
            NEXT RANK: DRAGON
          </p>
        </div>

        <div className="mt-4 flex items-center gap-2 sm:gap-3">
          <img src="/app/icon-phoenix.png" alt="" className="size-11 shrink-0 object-contain sm:size-14" />
          <span className="w-12 shrink-0 font-display text-2xl text-[#14110f] sm:w-14 sm:text-3xl">
            {pct}%
          </span>
          <div
            className="relative h-7 min-w-0 flex-1 sm:h-8"
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="VIP progress, 55 percent to Dragon"
          >
            <div
              className="absolute inset-0 overflow-hidden rounded-full border-2 border-[#14110f]"
              style={{
                background:
                  "repeating-linear-gradient(-48deg, #e10600 0 12px, #fff 12px 22px)",
              }}
            />
            <span
              className="absolute top-1/2 size-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white bg-[#e10600] shadow-[0_0_0_2px_#14110f] sm:size-9"
              style={{ left: `${pct}%` }}
            />
          </div>
          <img src="/app/icon-dragon.png" alt="" className="size-11 shrink-0 object-contain sm:size-14" />
        </div>

        <div className="mt-2 flex items-center justify-between px-1">
          <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#14110f] sm:text-base">
            <img src="/app/icon-xp.png" alt="" className="size-5" />
            10,000
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#14110f] sm:text-base">
            150,000
            <img src="/app/icon-xp.png" alt="" className="size-5" />
          </span>
        </div>
      </div>
    </section>
  );
}

function ContinuePlaying() {
  return (
    <section aria-label="Continue playing">
      <SectionLink to="/app/game-room">CONTINUE PLAYING {">"}</SectionLink>
      <Link to="/app/game-room" className="mt-3 block transition-transform hover:scale-[1.01]">
        <Art src="/app/banner-blackjack.png" alt="Pokémon Blackjack" />
      </Link>
    </section>
  );
}

function PokeballsRow() {
  return (
    <section aria-label="Pokéballs">
      <SectionLink to="/app/pokeballs">POKEBALLS {">"}</SectionLink>
      <div className="mt-4 grid grid-cols-4 gap-2 sm:gap-4">
        {BALLS.map((ball) => (
          <Link
            key={ball.id}
            to="/app/pokeballs"
            className="group flex flex-col items-center gap-3"
          >
            <img
              src={ball.src}
              alt=""
              className="w-full max-w-[180px] object-contain transition-transform duration-150 group-hover:scale-105 group-active:scale-95"
              draggable={false}
            />
            <span className="rounded-full border-2 border-black bg-white px-3 py-2 text-center font-display text-sm leading-none text-[#14110f] shadow-[3px_3px_0_#14110f] transition-transform group-hover:-translate-y-0.5 sm:px-5 sm:py-2.5 sm:text-xl">
              {ball.name} {ball.price}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function GameRoomBanners() {
  const banners = [
    { src: "/app/banner-energy-call.png", alt: "Energy Call" },
    { src: "/app/banner-blackjack.png", alt: "Pokémon Blackjack" },
    { src: "/app/banner-slab-battles.png", alt: "Slab Battles" },
  ];
  return (
    <section aria-label="Game Room">
      <SectionLink to="/app/game-room">GAME ROOM {">"}</SectionLink>
      <div className="mt-4 flex flex-col gap-3">
        {banners.map((banner) => (
          <Link
            key={banner.alt}
            to="/app/game-room"
            className="block transition-transform hover:scale-[1.01]"
          >
            <Art src={banner.src} alt={banner.alt} />
          </Link>
        ))}
      </div>
    </section>
  );
}

function QuestsAndRaffles() {
  return (
    <section className="grid items-stretch gap-4 md:grid-cols-2" aria-label="Quests and raffles">
      <div className="flex flex-col rounded-[1.7rem] bg-[#efefef] p-4 sm:p-5">
        <Link to="/app/quests" className="mb-4 self-start font-display text-2xl text-[#14110f] sm:text-3xl">
          QUESTS {">"}
        </Link>
        <div className="flex flex-1 flex-col justify-center gap-3">
          {QUESTS.map((quest) => (
            <Link key={quest.name} to="/app/quests" className="group flex items-center gap-2">
              <span
                className="headline-pop flex-1 rounded-full border-2 border-black px-4 py-3 font-display text-lg leading-none shadow-[3px_3px_0_#14110f] transition-transform group-hover:scale-[1.02] sm:text-2xl"
                style={{ backgroundColor: quest.bg }}
              >
                {quest.name}
              </span>
              <img src="/app/icon-ticket.png" alt="" className="size-9 shrink-0 sm:size-11" />
              <img src="/app/icon-star.png" alt="" className="-ml-1 size-9 shrink-0 sm:size-11" />
            </Link>
          ))}
        </div>
      </div>

      <Link to="/app/rewards" className="relative block overflow-hidden rounded-[1.7rem] shadow-[0_10px_24px_rgba(0,0,0,0.35)]">
        <img
          src="/app/raffles-art.png"
          alt="Raffles. Enter now."
          className="block w-full"
          draggable={false}
        />
        <span className="headline-pop absolute left-4 top-4 font-display text-2xl sm:text-3xl">
          RAFFLES {">"}
        </span>
      </Link>
    </section>
  );
}
