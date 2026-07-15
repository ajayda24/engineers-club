"use client";

import Image from "next/image";
import emblem from "../../public/emblem.png";
import { useInterest } from "./interest-store";

const LINKS = [
  { label: "Events", href: "#events" },
  { label: "Branches", href: "#branches" },
  { label: "What we do", href: "#activities" },
  { label: "Join", href: "#join" },
];

export default function Nav() {
  const { picked } = useInterest();

  return (
    <nav className="flex items-center justify-between gap-2 px-2 py-5 sm:gap-4 sm:px-6">
      <a href="#top" className="group flex min-w-0 items-center gap-2 sm:gap-3">
        {/* emblem.png is the transparent, wordmark-free cut of the logo art
            (see scripts/build-emblem.mjs), so it needs no backing disc — the
            wordmark beside it is live text. */}
        <span className="relative h-10 w-10 shrink-0 transition-transform group-hover:scale-105 sm:h-14 sm:w-14">
          <Image
            src={emblem}
            alt=""
            fill
            priority
            sizes="56px"
            className="object-contain"
          />
        </span>
        <span className="bubble-text truncate text-lg tracking-tight sm:text-2xl">
          <span className="text-steel">ENGINEERS</span>{" "}
          <span className="text-ink/45">CLUB</span>
        </span>
      </a>

      <div className="hidden items-center gap-8 md:flex">
        {LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-lg font-semibold text-ink/60 transition-colors hover:text-steel"
          >
            {link.label}
          </a>
        ))}
      </div>

      <a
        href="#join"
        className="relative flex shrink-0 items-center gap-2 rounded-full bg-steel px-5 py-2.5 font-extrabold tracking-wide text-white transition-transform hover:scale-105 active:scale-95 sm:px-6 sm:py-3"
      >
        JOIN
        {picked.length > 0 && (
          <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-zap text-xs font-bold text-ink">
            {picked.length}
          </span>
        )}
      </a>
    </nav>
  );
}
