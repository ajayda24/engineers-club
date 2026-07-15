import ActivityList from "./components/activity-list";
import Hero from "./components/hero";
import { InterestProvider } from "./components/interest-store";
import Join from "./components/join";
import Marquee from "./components/marquee";
import Nav from "./components/nav";
import { EventsCard, EveryBranchCard } from "./components/side-cards";
import {
  ACTIVITIES,
  CLUB_NAME,
  COLLEGE_NAME,
  SITE_URL,
  TAGLINE,
} from "./data";

/** Structured data so search engines describe the club correctly. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: CLUB_NAME,
  alternateName: `${CLUB_NAME}, ${COLLEGE_NAME}`,
  slogan: TAGLINE,
  description:
    "A student club open to every engineering branch, running hackathons, workshops, sports, games and tech talks.",
  // Absolute — crawlers reject relative URLs in structured data.
  url: SITE_URL,
  logo: `${SITE_URL}/icon-512.png`,
  image: `${SITE_URL}/opengraph-image.png`,
  parentOrganization: {
    "@type": "CollegeOrUniversity",
    name: COLLEGE_NAME,
  },
  knowsAbout: ACTIVITIES.map((a) => a.name),
};

export default function Home() {
  return (
    <InterestProvider>
      {/* Escaping "<" per the Next.js JSON-LD guidance — JSON.stringify alone
          does not sanitise strings for injection into a script tag. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div id="top" className="mx-auto max-w-375 px-3 pb-6 sm:px-5">
        <Nav />

        <main className="flex flex-col gap-4">
          {/* Asymmetric split: oversized hero, stacked cards alongside */}
          <div className="grid gap-4 lg:grid-cols-[1fr_minmax(300px,0.42fr)]">
            <Hero />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <EventsCard />
              <EveryBranchCard />
            </div>
          </div>

          <ActivityList />
          <Marquee />
          <Join />
        </main>

        <footer className="flex flex-wrap items-center justify-between gap-3 px-2 py-8 text-sm font-semibold text-ink/45">
          <p>© {new Date().getFullYear()} Engineers Club</p>
          <p>By students, for students ⚙️</p>
        </footer>
      </div>
    </InterestProvider>
  );
}
