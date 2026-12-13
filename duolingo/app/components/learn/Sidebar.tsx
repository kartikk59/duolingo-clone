"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "../Logo";
import {
  HomeNavIcon,
  MoreNavIcon,
  ProfileNavIcon,
  QuestsNavIcon,
  ShieldNavIcon,
  ShopNavIcon,
} from "./icons";

const items = [
  { label: "Learn", icon: HomeNavIcon, href: "/learn" },
  { label: "Leaderboards", icon: ShieldNavIcon, href: "/leaderboard" },
  { label: "Quests", icon: QuestsNavIcon, href: "/quests" },
  { label: "Shop", icon: ShopNavIcon, href: "/shop" },
  { label: "Profile", icon: ProfileNavIcon, href: "/profile" },
  { label: "More", icon: MoreNavIcon, href: "/settings" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-screen w-[248px] shrink-0 flex-col border-r-2 border-[#e5e5e5] bg-white px-4 py-6 lg:flex">
      <div className="px-2">
        <Logo />
      </div>

      <nav className="mt-8 flex flex-col gap-1.5">
        {items.map((item) => {
          const Icon = item.icon;
          const active = item.href !== undefined && pathname === item.href;
          const className = `flex items-center gap-4 rounded-xl border-2 px-3 py-3 text-[13px] font-extrabold uppercase tracking-wide transition-colors ${
            active
              ? "border-[#84d8ff] bg-[#ddf4ff] text-[#1cb0f6]"
              : "border-transparent text-[#777777] hover:bg-[#f7f7f7]"
          }`;

          if (item.href) {
            return (
              <Link key={item.label} href={item.href} className={className}>
                <Icon className="h-7 w-7" />
                {item.label}
              </Link>
            );
          }

          return (
            <button
              key={item.label}
              type="button"
              title="Coming soon"
              className={`${className} cursor-pointer`}
            >
              <Icon className="h-7 w-7" />
              {item.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
