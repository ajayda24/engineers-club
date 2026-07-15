import HeroGadget from "./hero-gadget";
import { DEPARTMENTS, INAUGURATION_LABEL, STATS } from "../data";

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden rounded-[2.5rem] bg-steel px-7 pb-8 pt-10 sm:px-10"
      aria-labelledby="hero-heading"
    >
      {/* Sparkle doodles, echoing the reference's hand-drawn marks */}
      <Sparkle className="left-6 top-24 hidden sm:block" />
      <Sparkle className="right-10 top-10 hidden rotate-45 lg:block" />

      <div className="relative grid items-center gap-6 lg:grid-cols-[1.15fr_minmax(0,1fr)]">
        <div className="@container relative z-10 min-w-0">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-bold uppercase tracking-widest text-white">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-zap opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-zap" />
            </span>
            {INAUGURATION_LABEL}
          </p>

          {/* Sized in cqw so the headline tracks its own column, not the
              viewport — at lg+ the column is far narrower than the screen. */}
          <h1
            id="hero-heading"
            className="bubble-text text-[clamp(3rem,18cqw,7.5rem)] text-white drop-shadow-[0_6px_0_rgba(0,0,0,0.10)]"
          >
            WE&apos;RE
            <br />
            LIIIVE!
          </h1>

          <p className="mt-6 max-w-sm text-lg font-semibold text-white/75">
            The Engineers Club launches this year — one club for every branch,
            every year, every engineer on campus.
          </p>
        </div>

        {/* Gadget sits below the headline on mobile, beside it on desktop */}
        <div className="relative h-64 sm:h-80 lg:h-104">
          <HeroGadget />
        </div>
      </div>

      {/* Free-to-join badge, the reference's price bubble in club terms */}
      <div className="absolute left-1/2 top-3/5 z-20 hidden -translate-x-1/2 -translate-y-1/2 lg:block">
        <div className="animate-wiggle rounded-full bg-zap px-8 py-5 text-center shadow-xl">
          <p className="text-xs font-bold uppercase tracking-widest text-ink/60">
            Join our
          </p>
          <p className="bubble-text text-2xl text-ink">COMMUNITY</p>
        </div>
      </div>

      {/* Every branch the club is open to */}
      <ul className="relative z-10 mt-8 flex flex-wrap gap-2">
        {DEPARTMENTS.map((dept) => (
          <li
            key={dept}
            className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-extrabold tracking-wider text-white"
          >
            {dept}
          </li>
        ))}
      </ul>

      <div className="relative z-10 mt-6 flex flex-wrap items-end justify-between gap-6">
        <dl className="flex gap-8">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="bubble-text block text-3xl text-white sm:text-4xl">
                  {stat.value}
                </span>
                <span className="text-sm font-semibold text-white/60">
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={`absolute h-10 w-10 animate-float-slow text-white/50 ${className}`}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    >
      <path d="M20 4v10M20 26v10M4 20h10M26 20h10M9 9l6 6M25 25l6 6M31 9l-6 6M15 25l-6 6" />
    </svg>
  );
}
