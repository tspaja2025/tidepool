"use client";

import { CheckinModal } from "@/components/CheckinModal";
import { MoodIcon } from "@/components/MoodIcon";
import { MoodLegend, MoodSleepChart } from "@/components/MoodSleepChart";
import { useTidepool } from "@/components/TidepoolProvider";
import {
  computePastVsPrevious,
  formatSleep,
  MOODS,
  QUOTE_LIBRARY,
} from "@/lib/store";
import { cn } from "@/lib/utils";
import { NotebookPen, Quote } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const { records, profile, preferences } = useTidepool();
  const [selectedBarIndex, setSelectedBarIndex] = useState<number>(
    records.length - 1,
  );
  const [isCheckinOpen, setIsCheckinOpen] = useState(false);

  const today = records[records.length - 1];
  const todayMoodInfo = MOODS[today.mood];
  const matchingQuotes = QUOTE_LIBRARY.filter((q) => q.mood === today.mood);
  const featuredQuote = matchingQuotes[0] ?? QUOTE_LIBRARY[0];

  const stats = computePastVsPrevious(records);
  const moodSign = stats.moodDelta >= 0 ? "+" : "";
  const sleepSign = stats.sleepDelta >= 0 ? "+" : "";

  const safeIndex = Math.min(selectedBarIndex, records.length - 1);
  const selectedRecord = records[safeIndex];
  const selectedMoodInfo = MOODS[selectedRecord.mood];

  const firstName = profile.name.trim().split(/\s+/)[0] || "Friend";

  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-page-margin py-gutter-xl flex flex-col gap-gutter-lg">
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <p className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
            Saturday, {today.date}, 2026
          </p>
          <h1 className="font-headline text-display-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Good morning, {firstName}
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setIsCheckinOpen(true)}
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-state-change self-start sm:self-auto whitespace-nowrap shrink-0"
        >
          <NotebookPen className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Update today&apos;s mood</span>
        </button>
      </section>

      <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-gutter-lg shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        <div
          className={cn(
            "flex flex-col justify-between gap-gutter-md",
            preferences.showDashboardQuote ? "lg:col-span-7" : "lg:col-span-12",
          )}
        >
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-md">
              <div
                className={cn(
                  "w-12 h-12 rounded-lg text-on-primary flex items-center justify-center shrink-0",
                  todayMoodInfo.bgClass,
                )}
              >
                <MoodIcon mood={today.mood} className="w-6 h-6" />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface-variant">
                  Today&apos;s check-in · {today.date}
                </span>
                <div className="flex items-center gap-gutter-sm">
                  <h2 className="font-headline text-headline-md text-on-surface">
                    {todayMoodInfo.label}
                  </h2>
                  <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-0.5 rounded-full bg-surface-container-low text-primary font-mono text-mono-sm tabular-nums">
                    {formatSleep(today.sleep)} sleep
                  </span>
                </div>
              </div>
            </div>
          </div>

          <p className="font-body text-body-lg text-on-surface text-pretty max-w-prose">
            {today.reflection}
          </p>

          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            aria-label="Today's feelings"
          >
            {today.feelings.map((feeling) => (
              <span
                key={feeling}
                className="inline-flex items-center px-gutter-md py-1 rounded-full bg-surface-container-low border border-outline-variant font-label text-label-md text-on-surface"
              >
                {feeling}
              </span>
            ))}
          </div>
        </div>

        {preferences.showDashboardQuote && (
          <aside className="lg:col-span-5 bg-surface-container-low border border-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="inline-flex items-center gap-gutter-xs font-label text-label-md text-primary">
                <Quote className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Mood reflection quote</span>
              </span>
              <span className="px-gutter-sm py-0.5 rounded-full bg-surface-container-lowest border border-outline-variant font-label text-label-md text-on-surface-variant whitespace-nowrap">
                For {todayMoodInfo.label}
              </span>
            </div>

            <blockquote className="font-headline text-headline-sm text-on-surface text-pretty">
              {featuredQuote.text}
            </blockquote>

            <footer className="flex items-center justify-between gap-gutter-sm">
              <cite className="not-italic font-body text-body-sm text-on-surface-variant">
                — {featuredQuote.author}
              </cite>
              <Link
                href="/quotes"
                className="font-label text-label-md text-primary hover:underline whitespace-nowrap"
              >
                All quotes
              </Link>
            </footer>
          </aside>
        )}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        <div className="lg:col-span-4 flex flex-col gap-gutter-lg">
          <article className="bg-surface-container-lowest border border-outline-variant rounded-xl p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md flex-1">
            <header className="flex items-start justify-between gap-gutter-sm">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-sm text-on-surface">
                  Average mood
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Past 5 check-ins vs. previous 5
                </p>
              </div>
              <span
                className={cn(
                  "inline-flex items-center gap-gutter-xs px-gutter-sm py-1 rounded-full font-mono text-mono-sm tabular-nums whitespace-nowrap",
                  stats.moodDelta >= 0
                    ? "bg-success-container text-on-success-container"
                    : "bg-secondary-container text-on-secondary-container",
                )}
              >
                {moodSign}
                {stats.moodDelta.toFixed(1)}
              </span>
            </header>

            <div className="flex items-baseline justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface-variant">
                  Past 5 check-ins
                </span>
                <div className="flex items-baseline gap-gutter-sm">
                  <span className="font-headline text-headline-md text-on-surface">
                    {MOODS[stats.roundedMoodKey].label}
                  </span>
                  <span className="font-mono text-mono-md text-primary tabular-nums">
                    {stats.avgMoodPast.toFixed(1)} / 5
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-end gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface-variant">
                  Previous 5
                </span>
                <span className="font-mono text-mono-md text-on-surface-variant tabular-nums">
                  {stats.avgMoodPrev.toFixed(1)} / 5
                </span>
              </div>
            </div>

            <p className="font-body text-body-sm text-on-surface-variant">
              {stats.moodDelta >= 0
                ? "Mood trended upward compared to the prior 5 check-ins."
                : "Mood dipped slightly compared to the prior 5 check-ins."}
            </p>
          </article>

          <article className="bg-surface-container-lowest border border-outline-variant rounded-xl p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md flex-1">
            <header className="flex items-start justify-between gap-gutter-sm">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-sm text-on-surface">
                  Average sleep
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Past 5 check-ins vs. previous 5
                </p>
              </div>
              <span
                className={cn(
                  "inline-flex items-center gap-gutter-xs px-gutter-sm py-1 rounded-full font-mono text-mono-sm tabular-nums whitespace-nowrap",
                  stats.sleepDelta >= 0
                    ? "bg-success-container text-on-success-container"
                    : "bg-secondary-container text-on-secondary-container",
                )}
              >
                {sleepSign}
                {stats.sleepDelta.toFixed(1)}h
              </span>
            </header>

            <div className="flex items-baseline justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface-variant">
                  Past 5 check-ins
                </span>
                <span className="font-mono text-mono-lg text-on-surface tabular-nums">
                  {stats.avgSleepPast.toFixed(1)}h
                </span>
              </div>

              <div className="flex flex-col items-end gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface-variant">
                  Previous 5
                </span>
                <span className="font-mono text-mono-md text-on-surface-variant tabular-nums">
                  {stats.avgSleepPrev.toFixed(1)}h
                </span>
              </div>
            </div>

            <p className="font-body text-body-sm text-on-surface-variant">
              {stats.sleepDelta >= 0
                ? `Rest increased by ${stats.sleepDelta.toFixed(1)} hours per night over your latest 5 entries.`
                : `Rest decreased by ${Math.abs(stats.sleepDelta).toFixed(1)} hours per night over your latest 5 entries.`}
            </p>
          </article>
        </div>

        <article className="lg:col-span-8 bg-surface-container-lowest border border-outline-variant rounded-xl p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-lg">
          <header className="flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-sm text-on-surface">
                Mood &amp; sleep trends (last 11 records)
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Click any bar to inspect that day&apos;s feelings and reflection
              </p>
            </div>

            <MoodLegend />
          </header>

          <MoodSleepChart
            records={records}
            selectedIndex={safeIndex}
            onSelectIndex={setSelectedBarIndex}
            heightClass="h-48"
            barMaxWidthClass="max-w-8"
          />

          <div className="bg-surface-container-low border border-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="font-headline text-headline-sm text-on-surface">
                  {selectedRecord.date}
                  {safeIndex === records.length - 1 ? " (Today)" : ""}
                </span>
                <span
                  className={cn(
                    "inline-flex items-center gap-1 px-gutter-sm py-0.5 rounded-full text-on-primary font-label text-label-md",
                    selectedMoodInfo.bgClass,
                  )}
                >
                  {selectedMoodInfo.label}
                </span>
              </div>
              <span className="font-mono text-mono-md text-on-surface tabular-nums">
                {formatSleep(selectedRecord.sleep)} sleep
              </span>
            </div>

            <p className="font-body text-body-md text-on-surface text-pretty">
              {selectedRecord.reflection}
            </p>

            <div className="flex flex-wrap items-center gap-gutter-xs">
              {selectedRecord.feelings.map((feeling) => (
                <span
                  key={feeling}
                  className="inline-flex items-center px-gutter-sm py-0.5 rounded-full bg-surface-container-lowest border border-outline-variant font-label text-label-md text-on-surface"
                >
                  {feeling}
                </span>
              ))}
            </div>
          </div>
        </article>
      </section>

      <CheckinModal
        open={isCheckinOpen}
        onClose={() => setIsCheckinOpen(false)}
        onSaved={() => setSelectedBarIndex(records.length - 1)}
      />
    </main>
  );
}
