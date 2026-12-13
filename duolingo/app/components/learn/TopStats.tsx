"use client";

import Link from "next/link";
import { Flag } from "../Flag";
import { Logo } from "../Logo";
import type { User } from "../../lib/api";
import { FlameIcon, GemIcon, HeartIcon, StarIcon } from "./icons";

export function TopStats({ user }: { user: User }) {
  return (
    <div className="flex items-center justify-between gap-3 px-4 py-3 sm:gap-4 sm:px-6 sm:py-4 lg:justify-end lg:px-8">
      <div className="lg:hidden">
        <Logo showWordmark={false} />
      </div>

      <div className="flex items-center gap-2.5 sm:gap-4 lg:gap-6">
        <div className="flex items-center gap-1.5">
          <Flag code="es" className="h-5 w-5 sm:h-7 sm:w-7" />
        </div>

        <div
          className={`flex items-center gap-1.5 ${
            user.streak > 0 ? "text-[#ff9600]" : "text-[#afafaf]"
          }`}
          title="Day streak"
        >
          <FlameIcon className="h-5 w-5 sm:h-7 sm:w-7" />
          <span className="text-sm font-extrabold sm:text-lg">
            {user.streak}
          </span>
        </div>

        <div
          className="hidden items-center gap-1.5 text-[#ffc800] sm:flex"
          title="Total XP"
        >
          <StarIcon className="h-5 w-5 sm:h-7 sm:w-7" />
          <span className="text-sm font-extrabold sm:text-lg">{user.xp}</span>
        </div>

        <Link
          href="/shop"
          className="flex items-center gap-1.5 text-[#1cb0f6] transition-opacity hover:opacity-80"
          title="Gems — open the shop"
        >
          <GemIcon className="h-5 w-5 sm:h-7 sm:w-7" />
          <span className="text-sm font-extrabold sm:text-lg">
            {user.gems}
          </span>
        </Link>

        <div className="flex items-center gap-1.5 text-[#ff4b4b]" title="Hearts">
          <HeartIcon className="h-5 w-5 sm:h-7 sm:w-7" />
          <span className="text-sm font-extrabold sm:text-lg">
            {user.super ? "∞" : user.hearts}
          </span>
        </div>
      </div>
    </div>
  );
}
