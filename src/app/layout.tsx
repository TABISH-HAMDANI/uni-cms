import type { Metadata } from "next";
import {
  Newsreader,
  IBM_Plex_Sans,
  IBM_Plex_Mono,
} from "next/font/google";
import "./globals.css";

/* Three faces, each with one job — src/design-tokens/typography.md.
   Geist used to load here as the dashboard's face; the dashboard now runs
   on the same tokens as everything else, so it was dropped rather than
   downloaded on every page for nothing. */

/* Display face — headlines and large figures only */
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

/* Body and UI face */
const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

/* Labels, chips and data */
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "UniCMS — One place to run your university",
  description:
    "UniCMS brings enrolment, attendance, grading, announcements and reporting into one place, so your staff spend less time on paperwork and more time with students.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${plexSans.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
