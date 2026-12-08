import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/app/coming-soon";

export const Route = createFileRoute("/app/game-room")({
  component: GameRoomPage,
});

function GameRoomPage() {
  return (
    <ComingSoon
      theme="game-room"
      active="game-room"
      title="Game Room"
      blurb="Slab Battles, Pokémon Blackjack, Energy Call, and Call the Grade — four game tiles with how-it-works and odds shown. The game screens land after the CC API + auth step."
    />
  );
}
