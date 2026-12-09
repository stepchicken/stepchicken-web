import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-forest/10 bg-white py-10 text-xs text-forest/65">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <img src="/images/logo-full.png" alt="StepChicken" className="h-16 w-16 object-contain" />
          <div>
          © {new Date().getFullYear()} StepChicken (stepchicken.com). All rights reserved.
          California Pasture-Raised Heritage Poultry.
          <div className="mt-1">
            Contact / 联系我们:{" "}
            <a href="mailto:tuostepchicken@gmail.com" className="font-semibold text-forest underline">
              tuostepchicken@gmail.com
            </a>
          </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-5">
          <Link href="/gift" className="hover:text-forest">Gift Cards</Link>
          <Link href="/redeem" className="hover:text-forest">Redeem</Link>
          <Link href="/dashboard" className="hover:text-forest">Member Portal</Link>
          <Link href="/#terms" className="hover:text-forest">Pilot Terms &amp; Refunds / 条款与退款</Link>
        </div>
      </div>
    </footer>
  );
}
