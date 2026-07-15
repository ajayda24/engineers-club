import { COLLEGE_NAME, TAGLINE } from "../data";

export default function Join() {
  return (
    <section
      id="join"
      className="relative overflow-hidden rounded-[2.5rem] bg-mint px-7 py-12 text-center sm:px-10 sm:py-16"
      aria-labelledby="join-heading"
    >
      <h2
        id="join-heading"
        className="bubble-text text-[clamp(2.5rem,7vw,5rem)] text-white"
      >
        BE THERE
        <br />
        FROM DAY ONE
      </h2>

      <p className="mx-auto mt-5 max-w-md text-lg font-semibold text-white/80">
        No experience needed, no branch left out. Every engineer on campus is
        welcome — come help us start something.
      </p>

      {/* TODO: point this at your real signup form / WhatsApp / Instagram */}
      <a
        href="#"
        className="mt-8 inline-flex items-center gap-3 rounded-full bg-ink px-10 py-5 text-xl font-extrabold text-white transition-transform hover:scale-105 active:scale-95"
      >
        Count me in
        <span aria-hidden="true">→</span>
      </a>

      <p className="mt-10 text-sm font-bold uppercase tracking-[0.2em] text-white/60">
        {TAGLINE}
      </p>
      <p className="mt-2 text-sm font-semibold text-white/50">{COLLEGE_NAME}</p>
    </section>
  );
}
