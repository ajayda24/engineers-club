export const CLUB_NAME = "ENGINEERS CLUB";
export const TAGLINE = "Build. Innovate. Inspire.";

// TODO: set to the real deployed URL before launch. Social platforms need
// absolute URLs for the share image, so previews break until this is right.
export const SITE_URL = "https://engineersclub.example.com";

export const COLLEGE_NAME = "IETCU";

// TODO: set the real inauguration date, then update INAUGURATION_LABEL to match
export const INAUGURATION_LABEL = "Launched";

/** Every B.Tech branch the club is open to. */
export const DEPARTMENTS = [
  "CSE",
  "IT",
  "ME",
  "EEE",
  "EC",
  "PT",
  "EP",
] as const;

export type Activity = {
  id: string;
  emoji: string;
  name: string;
  blurb: string;
};

/** What the club actually does — not engineering disciplines, but events. */
export const ACTIVITIES: Activity[] = [
  {
    id: "hackathons",
    emoji: "💻",
    name: "Hackathons",
    blurb: "Team up and build it in a weekend",
  },
  {
    id: "workshops",
    emoji: "🔧",
    name: "Workshops",
    blurb: "Hands-on sessions, run by seniors and alumni",
  },
  {
    id: "sports",
    emoji: "⚽",
    name: "Sports",
    blurb: "Inter-department matches and tournaments",
  },
  {
    id: "games",
    emoji: "🎮",
    name: "Games & E-sports",
    blurb: "Gaming nights and campus leagues",
  },
  {
    id: "talks",
    emoji: "🎤",
    name: "Tech Talks",
    blurb: "Talks and panels across every branch",
  },
];

/**
 * A brand-new club has no track record, so these describe what it *is*
 * rather than inventing history it hasn't earned yet.
 */
export const STATS = [
  { value: "2026", label: "Initializing" },
  { value: `0${DEPARTMENTS.length}`, label: "departments" },
  { value: "All", label: "years welcome" },
];

export const MARQUEE_ITEMS = [
  "BUILD.",
  "⚙",
  "INNOVATE.",
  "⚙",
  "INSPIRE.",
  "⚙",
];
