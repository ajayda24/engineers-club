export function EventsCard() {
  return (
    <section
      id="events"
      className="group relative overflow-hidden rounded-[2.5rem] bg-sky px-7 py-8"
      aria-labelledby="events-heading"
    >
      <h2
        id="events-heading"
        className="bubble-text text-5xl leading-none text-ink sm:text-6xl"
      >
        EVENTS
      </h2>
      <p className="mt-2 text-lg font-semibold text-ink/60">
        Hackathons, workshops, sports & more
      </p>

      <div className="relative mt-6 flex items-end justify-between gap-4">
        <div className="relative">
          {/* Hand-scrawled cue, like the reference's arrow */}
          <p className="bubble-text rotate-[-8deg] text-2xl text-white">
            FROM
            <br />
            DAY 1
          </p>
          <svg
            viewBox="0 0 60 40"
            className="mt-1 h-8 w-14 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="4 5"
            aria-hidden="true"
          >
            <path d="M2 4c18 20 34 26 54 30" />
            <path d="M46 36l10-2-6-8" strokeDasharray="0" />
          </svg>
        </div>

        <span className="animate-float text-[5rem] leading-none transition-transform duration-300 group-hover:scale-110 sm:text-[7rem]">
          🎉
        </span>
      </div>

      <a
        href="#activities"
        className="mt-4 flex w-full items-center justify-center gap-3 rounded-full bg-ink px-6 py-4 font-extrabold tracking-wide text-white transition-transform hover:scale-[1.03] active:scale-95"
      >
        SEE WHAT&apos;S ON
        <span aria-hidden="true">→</span>
      </a>
    </section>
  );
}

export function EveryBranchCard() {
  return (
    <section
      id="branches"
      className="group relative overflow-hidden rounded-[2.5rem] bg-coral px-7 py-8"
      aria-labelledby="branches-heading"
    >
      <h2
        id="branches-heading"
        className="bubble-text text-5xl leading-none text-white sm:text-6xl"
      >
        EVERY
        <br />
        BRANCH
      </h2>

      <div className="relative mt-4 flex justify-center">
        <span className="animate-float-slow text-[6rem] leading-none transition-transform duration-300 group-hover:rotate-6 sm:text-[8rem]">
          🤝
        </span>
      </div>

      <p className="mt-4 text-center text-lg font-semibold text-white/90">
        CSE, IT, ME, EEE, EC, PT, EP — if you&apos;re an engineer here, this club
        is yours.
      </p>
    </section>
  );
}
