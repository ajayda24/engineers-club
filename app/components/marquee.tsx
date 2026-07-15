import { MARQUEE_ITEMS } from "../data";

export default function Marquee() {
  // Duplicated so the -50% keyframe loops seamlessly.
  const reel = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="overflow-hidden rounded-full bg-zap py-4 ">
      <div className="animate-marquee flex w-max gap-3 sm:gap-8 px-4 mx-auto">
        {reel.map((item, i) => (
          <span
            key={i}
            className="bubble-text shrink-0 text-xl text-ink sm:text-3xl"
            aria-hidden={i >= MARQUEE_ITEMS.length}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
