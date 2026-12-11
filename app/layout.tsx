import type { Metadata } from "next";
import { Instrument_Sans, Space_Grotesk, Space_Mono } from 'next/font/google';
import "./globals.css";
import { TidepoolProvider } from "@/components/TidepoolProvider";
import { TopHeader } from "@/components/TopHeader";
import { PageTransition } from "@/components/PageTransition";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  weight: ["600", "700"],
  subsets: ["latin"],
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  weight: ["400", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tidepool - Mood & Sleep Tracker",
  description: "Daily mood and sleep journal for tracking emotional patterns, sleep duration, and curated reflections",
  openGraph: {
    title: "Tidepool - Mood & Sleep Tracker",
    description: "Daily mood and sleep journal for tracking emotional patterns, sleep duration, and curated reflections",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Tidepool - Mood & Sleep Tracker",
    description: "Daily mood and sleep journal for tracking emotional patterns, sleep duration, and curated reflections",
  }
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${instrumentSans.variable} ${spaceMono.variable}`}
    >
      <body suppressHydrationWarning className="bg-surface text-on-surface font-body antialiased min-h-screen flex flex-col">
        <TidepoolProvider>
          <div className="min-h-screen flex flex-col">
            <TopHeader />
            <PageTransition>{children}</PageTransition>
          </div>
        </TidepoolProvider>
      </body>
    </html>
  );
}
