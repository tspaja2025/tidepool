"use client";

import {
  ChartMode,
  MoodLegend,
  MoodSleepChart,
} from "@/components/MoodSleepChart";
import { useTidepool } from "@/components/TidepoolProvider";
import {
  computeFeelingCounts,
  computePastVsPrevious,
  formatSleep,
  MOODS,
} from "@/lib/store";
import { cn } from "@/lib/utils";
import { Moon } from "lucide-react";
import { useState } from "react";

export default function TrendsPage() {
  const { records } = useTidepool();
  const [selectedBarIndex, setSelectedBarIndex] = useState<number>(
    records.length - 1,
  );
  const [chartMode, setChartMode] = useState<ChartMode>("sleep-mood");

  const stats = computePastVsPrevious(records);
  const moodSign = stats.moodDelta >= 0 ? "+" : "";
  const sleepSign = stats.sleepDelta > 0 ? "+" : "";

  const feelingCounts = computeFeelingCounts(records);
  const topFeeling = feelingCounts[0] ?? ["Calm", 0];
  const topFourFeelings = feelingCounts.slice(0, 4);

  const safeIndex = Math.min(selectedBarIndex, records.length - 1);
  const selectedRecord = records[safeIndex];
  const selectedMoodInfo = MOODS[selectedRecord.mood];

  const firstDate = records[0]?.date ?? "Nov 25";
  const lastDate = records[records.length - 1]?.date ?? "Dec 5";

  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-page-margin py-gutter-xl flex flex-col gap-gutter-lg">
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <p className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
            {firstDate} – {lastDate} · {records.length} most recent records
          </p>
          <h1 className="font-headline text-display-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Mood &amp; sleep trend graph
          </h1>
        </div>

        <div
          className="inline-flex items-center gap-gutter-xs p-1 rounded-full bg-surface-container-lowest border border-outline-variant self-start sm:self-auto"
          role="tablist"
          aria-label="Chart metric mode"
        >
          <button
            type="button"
            role="tab"
            aria-selected={chartMode === "sleep-mood"}
            onClick={() => setChartMode("sleep-mood")}
            className={cn(
              "px-gutter-md py-1.5 rounded-full font-label text-label-md transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
              chartMode === "sleep-mood"
                ? "bg-primary text-on-primary"
                : "text-on-surface-variant hover:text-on-surface",
            )}
          >
            Sleep &amp; Mood
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={chartMode === "mood-only"}
            onClick={() => setChartMode("mood-only")}
            className={cn(
              "px-gutter-md py-1.5 rounded-full font-label text-label-md transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
              chartMode === "mood-only"
                ? "bg-primary text-on-primary"
                : "text-on-surface-variant hover:text-on-surface",
            )}
          >
            Mood Score
          </button>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
        <article className="bg-surface-container-lowest border border-outline-variant rounded-xl p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-sm h-full">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-md text-on-surface-variant">
              Past 5 vs. previous 5 mood
            </span>
            <span
              className={cn(
                "px-gutter-sm py-0.5 rounded-full font-mono text-mono-sm tabular-nums whitespace-nowrap",
                stats.moodDelta >= 0
                  ? "bg-success-container text-on-success-container"
                  : "bg-secondary-container text-on-secondary-container",
              )}
            >
              {moodSign}
              {stats.moodDelta.toFixed(1)}
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-gutter-sm">
            <span className="font-headline text-headline-md text-on-surface">
              {MOODS[stats.roundedMoodKey].label} (
              {stats.avgMoodPast.toFixed(1)})
            </span>
            <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
              Prior: {stats.avgMoodPrev.toFixed(1)}
            </span>
          </div>
        </article>

        <article className="bg-surface-container-lowest border border-outline-variant rounded-xl p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-sm h-full">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-md text-on-surface-variant">
              Past 5 vs. previous 5 sleep
            </span>
            <span
              className={cn(
                "px-gutter-sm py-0.5 rounded-full font-mono text-mono-sm tabular-nums whitespace-nowrap",
                stats.sleepDelta >= 0
                  ? "bg-success-container text-on-success-container"
                  : "bg-secondary-container text-on-secondary-container",
              )}
            >
              {sleepSign}
              {stats.sleepDelta.toFixed(1)}h
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-gutter-sm">
            <span className="font-mono text-mono-lg text-on-surface tabular-nums">
              {stats.avgSleepPast.toFixed(1)}h
            </span>
            <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
              Prior: {stats.avgSleepPrev.toFixed(1)}h
            </span>
          </div>
        </article>

        <article className="bg-surface-container-lowest border border-outline-variant rounded-xl p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-sm h-full">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-md text-on-surface-variant">
              Most frequent feeling
            </span>
            <span className="px-gutter-sm py-0.5 rounded-full bg-surface-container-low text-primary font-mono text-mono-sm tabular-nums whitespace-nowrap">
              {topFeeling[1]} days
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-gutter-sm">
            <span className="font-headline text-headline-md text-on-surface">
              {topFeeling[0]}
            </span>
            <span className="font-body text-body-sm text-on-surface-variant">
              Across {records.length} check-ins
            </span>
          </div>
        </article>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        <article className="lg:col-span-8 bg-surface-container-lowest border border-outline-variant rounded-xl p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-lg">
          <header className="flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-sm text-on-surface">
                {chartMode === "sleep-mood"
                  ? "Sleep duration & mood by day"
                  : "Daily mood score (1–5)"}
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Select any bar to inspect feelings and reflections
              </p>
            </div>

            <MoodLegend />
          </header>

          <MoodSleepChart
            records={records}
            selectedIndex={safeIndex}
            onSelectIndex={setSelectedBarIndex}
            mode={chartMode}
            heightClass="h-60"
            barMaxWidthClass="max-w-9"
          />
        </article>

        <div className="lg:col-span-4 flex flex-col gap-gutter-lg">
          <article className="bg-surface-container-lowest border border-outline-variant rounded-xl p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
            <header className="flex items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="font-headline text-headline-sm text-on-surface">
                  {selectedRecord.date}
                  {safeIndex === records.length - 1 ? " (Today)" : ""}
                </span>
              </div>
              <span
                className={cn(
                  "inline-flex items-center gap-1 px-gutter-sm py-0.5 rounded-full text-on-primary font-label text-label-md whitespace-nowrap",
                  selectedMoodInfo.bgClass,
                )}
              >
                {selectedMoodInfo.label}
              </span>
            </header>

            <div className="flex items-center gap-gutter-sm">
              <Moon
                className="w-4 h-4 text-primary shrink-0"
                aria-hidden="true"
              />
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
                  className="inline-flex items-center px-gutter-sm py-0.5 rounded-full bg-surface-container-low border border-outline-variant font-label text-label-md text-on-surface"
                >
                  {feeling}
                </span>
              ))}
            </div>
          </article>

          <article className="bg-surface-container-lowest border border-outline-variant rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md flex-1">
            <h2 className="font-headline text-headline-sm text-on-surface">
              Top feelings ({records.length} days)
            </h2>
            <div className="flex flex-col gap-gutter-sm">
              {topFourFeelings.map(([name, count]) => {
                const pct = Math.round((count / records.length) * 100);
                return (
                  <div key={name} className="flex flex-col gap-1">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-md text-on-surface">
                        {name}
                      </span>
                      <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                        {count} / {records.length}
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-surface-container-low overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary transition-all duration-surface-enter"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
