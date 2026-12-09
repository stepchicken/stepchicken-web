import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Holiday Gift Cards | StepChicken",
  description:
    "Give 3, 6, or 12 step-verified pasture chickens. Recipients activate online and receive monthly deliveries starting spring 2027.",
};

export default function GiftLayout({ children }: { children: React.ReactNode }) {
  return children;
}
