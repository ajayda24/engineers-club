"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The hero centrepiece: a chunky cog stack that leans toward the pointer,
 * standing in for the reference design's stacked cookies.
 *
 * Everything is sized relative to the square container rather than in fixed
 * pixels, so the whole assembly — including the pieces that hang off its
 * edges — shrinks with the viewport instead of overflowing on phones.
 */
export default function HeroGadget() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    function handleMove(event: PointerEvent) {
      const rect = el!.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      // Normalise pointer offset to roughly [-1, 1], then clamp.
      const x = (event.clientX - cx) / (window.innerWidth / 2);
      const y = (event.clientY - cy) / (window.innerHeight / 2);
      setTilt({
        x: Math.max(-1, Math.min(1, x)),
        y: Math.max(-1, Math.min(1, y)),
      });
    }

    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none relative flex h-full w-full items-center justify-center overflow-hidden"
    >
      {/* Square stage: caps at the container's smaller dimension and leaves
          room for the chip and small cog that overhang its edges. */}
      <div
        className="relative aspect-square w-[min(100%,--spacing(64))] max-h-full"
        style={{
          transform: `perspective(900px) rotateY(${tilt.x * 12}deg) rotateX(${
            -tilt.y * 12
          }deg) translate3d(${tilt.x * 3}%, ${tilt.y * 3}%, 0)`,
          transition: "transform 300ms ease-out",
          willChange: "transform",
        }}
      >
        {/* Big cog fills ~72% of the stage, centred */}
        <div className="absolute left-1/2 top-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2">
          <Cog className="animate-spin-slow h-full w-full text-white" teeth={12} />
        </div>

        {/* Small cog, counter-rotating, tucked into the lower-right */}
        <div className="absolute bottom-[2%] right-[2%] h-[40%] w-[40%]">
          <Cog
            className="animate-spin-slow h-full w-full text-steel-deep [animation-direction:reverse]"
            teeth={9}
          />
        </div>

        {/* Chip that bobs independently, upper-left */}
        <div className="animate-float absolute left-0 top-[8%] h-[26%] w-[26%]">
          <div className="flex h-full w-full rotate-12 items-center justify-center rounded-2xl bg-zap text-[clamp(1.25rem,4vw,2.25rem)] shadow-[0_8px_0_rgba(0,0,0,0.12)]">
            ⚡
          </div>
        </div>
      </div>
    </div>
  );
}

function Cog({
  teeth,
  className = "",
}: {
  teeth: number;
  className?: string;
}) {
  // Build the tooth ring procedurally so the cog stays crisp at any size.
  const spokes = Array.from({ length: teeth }, (_, i) => (i * 360) / teeth);

  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <g fill="currentColor">
        {spokes.map((angle) => (
          <rect
            key={angle}
            x="92"
            y="4"
            width="16"
            height="34"
            rx="5"
            transform={`rotate(${angle} 100 100)`}
          />
        ))}
        <circle cx="100" cy="100" r="72" />
      </g>
      <circle cx="100" cy="100" r="30" className="fill-steel" />
    </svg>
  );
}
