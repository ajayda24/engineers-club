"use client";

import { ACTIVITIES } from "../data";
import { useInterest } from "./interest-store";

export default function ActivityList() {
  const { toggle, has, picked } = useInterest();

  return (
    <section
      id="activities"
      className="rounded-[2.5rem] bg-white p-5 sm:p-10"
      aria-labelledby="activities-heading"
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,2.1fr)] lg:gap-12">
        <div className="min-w-0">
          <h2
            id="activities-heading"
            className="bubble-text text-5xl leading-[0.85] text-ink sm:text-6xl"
          >
            WHAT
            <br />
            WE DO
          </h2>
          <p className="mt-4 max-w-xs text-lg text-ink/55">
            Star what you&apos;d turn up for — it tells us what to run first.
          </p>
          {picked.length > 0 && (
            <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-steel px-4 py-2 text-sm font-bold text-white">
              {picked.length} starred ✨
            </p>
          )}
        </div>

        {/* min-w-0: as a grid item this defaults to min-width:auto, which lets
            the widest blurb inflate the whole column past the card. */}
        <ul className="flex min-w-0 flex-col">
          {ACTIVITIES.map((activity) => {
            const active = has(activity.id);
            return (
              <li
                key={activity.id}
                className="group flex min-w-0 items-center gap-3 border-b border-ink/10 py-4 last:border-0 sm:gap-6"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-soft text-2xl transition-transform group-hover:scale-110 group-hover:-rotate-6 sm:h-14 sm:w-14 sm:text-3xl">
                  {activity.emoji}
                </span>

                <div className="min-w-0 flex-1">
                  <p className="text-base font-extrabold leading-tight text-ink sm:text-lg">
                    {activity.name}
                  </p>
                  {/* Wraps on narrow screens rather than truncating — an
                      ellipsised blurb tells the reader nothing. */}
                  <p className="text-sm text-ink/50 sm:truncate">
                    {activity.blurb}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => toggle(activity.id)}
                  aria-pressed={active}
                  aria-label={`${active ? "Unstar" : "Star"} ${activity.name}`}
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xl font-bold transition-all active:scale-90 sm:h-11 sm:w-11 ${
                    active
                      ? "scale-105 bg-zap text-ink"
                      : "bg-steel/10 text-steel hover:bg-steel hover:text-white"
                  }`}
                >
                  {active ? "★" : "+"}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
