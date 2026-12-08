import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app/app-shell";
import { HomePage } from "@/components/app/home";

export const Route = createFileRoute("/app")({
  component: AppHome,
});

function AppHome() {
  return (
    <AppShell theme="christmas" active="home">
      <HomePage />
    </AppShell>
  );
}
