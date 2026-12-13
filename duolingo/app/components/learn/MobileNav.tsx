"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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
  { label: "Leagues", icon: ShieldNavIcon, href: "/leaderboard" },
  { label: "Quests", icon: QuestsNavIcon, href: "/quests" },
  { label: "Shop", icon: ShopNavIcon, href: "/shop" },
  { label: "Profile", icon: ProfileNavIcon, href: "/profile" },
  { label: "More", icon: MoreNavIcon, href: "/settings" },
];

const HIDDEN_ROUTES = [
  "/",
  "/login",
  "/signup",
  "/register",
  "/onboarding",
  "/welcome",
];

export function MobileNav() {
  const pathname = usePathname();

  if (
    HIDDEN_ROUTES.includes(pathname) ||
    pathname.startsWith("/learn/lesson")
  ) {
    return null;
  }

  return (
    <>
      <div
        aria-hidden="true"
        className="lg:hidden"
        style={{ height: "calc(64px + env(safe-area-inset-bottom))" }}
      />

      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-[#e5e5e5] bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        <ul className="flex items-stretch justify-around px-1">
          {items.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/learn"
                ? pathname.startsWith("/learn")
                : pathname === item.href;

            return (
              <li key={item.label} className="min-w-0 flex-1">
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex flex-col items-center gap-0.5 pb-2 pt-1.5 transition-colors ${
                    active
                      ? "text-[#1cb0f6]"
                      : "text-[#afafaf] hover:text-[#777777]"
                  }`}
                >
                  <span
                    className={`flex h-9 w-12 items-center justify-center rounded-xl transition-colors ${
                      active ? "bg-[#ddf4ff]" : ""
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="w-full truncate text-center text-[9px] font-extrabold uppercase tracking-wide sm:text-[10px]">
                    {item.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
