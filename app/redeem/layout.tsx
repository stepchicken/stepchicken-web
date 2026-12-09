import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Redeem Your Gift Card | StepChicken",
  description:
    "Activate your StepChicken gift card, choose your California delivery preference, and name your first 1,000,000-step bird.",
};

export default function RedeemLayout({ children }: { children: React.ReactNode }) {
  return children;
}
