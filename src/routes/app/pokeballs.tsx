import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/app/coming-soon";

export const Route = createFileRoute("/app/pokeballs")({
  component: PokeballsPage,
});

function PokeballsPage() {
  return (
    <ComingSoon
      theme="christmas"
      active="pokeballs"
      title="Pokéballs"
      blurb="All five Pokéballs — Nova, Radiant, Inferno, Luxe, and Royal — with prices, EV, rarity odds, and profit odds shown before you rip. Rip flow and sell-back land with the CC API step."
    />
  );
}
