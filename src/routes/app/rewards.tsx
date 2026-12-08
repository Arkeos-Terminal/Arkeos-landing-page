import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/app/coming-soon";

export const Route = createFileRoute("/app/rewards")({
  component: RewardsPage,
});

function RewardsPage() {
  return (
    <ComingSoon
      theme="christmas"
      active="rewards"
      title="Rewards"
      blurb="1.5% cashback on every rip (collected weekly), XP bar and tiers, Rip Meter, Streak, weekly/monthly bonus pools, and raffles. The Rewards screen lands with the accounts layer."
    />
  );
}
