import Link from "next/link";
import { SdLogo } from "../brand/SdLogo";

const NAV = [
  { label: "HOME", href: "/login", active: true },
  { label: "CASINO", href: "#" },
  { label: "LIVE CASINO", href: "#" },
  { label: "SLOTS", href: "#" },
  { label: "PROMOTIONS", href: "#" },
  { label: "VIP", href: "#" },
  { label: "ABOUT US", href: "#" },
];

export function SiteHeader() {
  return (
    <header className="relative z-20 bg-gradient-to-b from-white/70 to-transparent">
      <div className="mx-auto flex h-[92px] max-w-[1440px] items-center justify-between gap-8 px-6 md:px-12">
        <Link href="/login" className="shrink-0">
          <SdLogo size={72} showWordmark wordmarkSize="lg" />
        </Link>

        <nav className="hidden items-center gap-7 xl:gap-9 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              data-active={item.active ? "true" : "false"}
              className="sd-nav-link"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
