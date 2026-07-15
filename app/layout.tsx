import type { Metadata, Viewport } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import { CLUB_NAME, COLLEGE_NAME, DEPARTMENTS, SITE_URL, TAGLINE } from "./data";
import "./globals.css";

const baloo = Baloo_2({
  variable: "--font-baloo",
  subsets: ["latin"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

const TITLE = `Engineers Club — ${TAGLINE}`;
const DESCRIPTION = `One club for every branch at ${COLLEGE_NAME} — ${DEPARTMENTS.join(
  ", ",
)}. Hackathons, workshops, sports, games and tech talks, open to every year.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    // Any future page that sets its own title gets the club name appended.
    template: `%s — ${CLUB_NAME}`,
  },
  description: DESCRIPTION,
  applicationName: CLUB_NAME,
  keywords: [
    "Engineers Club",
    COLLEGE_NAME,
    "student club",
    "hackathon",
    "workshops",
    "tech talks",
    "college club",
    "engineering students",
    ...DEPARTMENTS,
  ],
  authors: [{ name: CLUB_NAME }],
  creator: CLUB_NAME,
  publisher: CLUB_NAME,
  category: "education",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: CLUB_NAME,
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    locale: "en_IN",
    // opengraph-image.png in this folder is picked up automatically.
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },
};

export const viewport: Viewport = {
  // Matches the page background so mobile browser chrome blends in.
  themeColor: "#eaeef3",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${baloo.variable} ${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-cream">{children}</body>
    </html>
  );
}
