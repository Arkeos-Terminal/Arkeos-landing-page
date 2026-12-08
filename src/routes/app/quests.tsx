import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/app/coming-soon";

export const Route = createFileRoute("/app/quests")({
  component: QuestsPage,
});

function QuestsPage() {
  return (
    <ComingSoon
      theme="christmas"
      active="quests"
      title="Quests"
      blurb="Daily quests (500 XP + 1 raffle ticket each) and the monthly quest (20,000 XP). Daily + monthly only — no weekly quests. The full quest screen lands with the accounts layer."
    />
  );
}
