import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Flock Dashboard | StepChicken",
  description:
    "Track your birds' step progress toward 1,000,000 steps and choose how each monthly bird is delivered.",
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return children;
}
