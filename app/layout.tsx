import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "StepChicken | 1,000,000-Step Verified Pasture Chicken Subscription",
  appleWebApp: {
    title: "StepChicken",
  },
  description:
    "Step-verified heritage chicken membership from our Los Angeles-area farm. 12 pasture-raised birds per year (6 Roasting Meat + 6 Slow-Simmering Soup) with 48h cold-chain delivery, pickup + 12 free eggs, or chef dine-in cooking.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-cream text-forest antialiased">
        {children}
        <Footer />
      </body>
    </html>
  );
}
