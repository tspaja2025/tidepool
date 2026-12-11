"use client";

import { MoodIcon } from "@/components/MoodIcon";
import { useTidepool } from "@/components/TidepoolProvider";
import { MOOD_SCORES_DESC, MOODS, MoodScore, QUOTE_LIBRARY } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Bookmark, Shuffle } from "lucide-react";
import { useState } from "react";

type FilterKey = MoodScore | "saved";

export default function QuotesPage() {
  const { records, savedQuoteIds, toggleSavedQuote } = useTidepool();
  const today = records[records.length - 1];
  const currentMood = today.mood;
  const currentMeta = MOODS[currentMood];

  const [activeFilter, setActiveFilter] = useState<FilterKey>(currentMood);
  const [featuredIndex, setFeaturedIndex] = useState<number>(0);

  const moodQuotes = QUOTE_LIBRARY.filter((q) => q.mood === currentMood);
  const featuredQuote =
    moodQuotes[featuredIndex % moodQuotes.length] ?? QUOTE_LIBRARY[0];
  const isFeaturedSaved = savedQuoteIds.includes(featuredQuote.id);

  const filterOptions: Array<{ key: FilterKey; label: string }> = [
    { key: currentMood, label: `Today: ${currentMeta.label}` },
    ...MOOD_SCORES_DESC.filter((m) => m !== currentMood).map((m) => ({
      key: m as FilterKey,
      label: MOODS[m].label,
    })),
    { key: "saved", label: `Saved (${savedQuoteIds.length})` },
  ];

  const displayedQuotes =
    activeFilter === "saved"
      ? QUOTE_LIBRARY.filter((q) => savedQuoteIds.includes(q.id))
      : QUOTE_LIBRARY.filter((q) => q.mood === activeFilter);

  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-page-margin py-gutter-xl flex flex-col gap-gutter-lg">
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <p className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
            Reflections curated for your check-in
          </p>
          <h1 className="font-headline text-display-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Mood quotes
          </h1>
        </div>

        <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-2 rounded-full bg-surface-container-lowest border border-outline-variant self-start sm:self-auto">
          <span
            className={cn(
              "w-3 h-3 rounded-full inline-block shrink-0",
              currentMeta.bgClass,
            )}
          />
          <span className="font-body text-body-sm text-on-surface-variant">
            Current mood:
          </span>
          <span className="font-label text-label-md text-on-surface">
            {currentMeta.label}
          </span>
        </div>
      </section>

      <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <div
              className={cn(
                "w-10 h-10 rounded-lg text-on-primary flex items-center justify-center shrink-0",
                currentMeta.bgClass,
              )}
            >
              <MoodIcon mood={currentMood} className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-label text-label-md text-primary">
                Featured for today
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                Matched to your {currentMeta.label.toLowerCase()} check-in
              </span>
            </div>
          </div>

          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => setFeaturedIndex((prev) => prev + 1)}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-surface-container-low border border-outline-variant text-on-surface font-label text-label-md hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change whitespace-nowrap"
            >
              <Shuffle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Next quote</span>
            </button>

            <button
              type="button"
              aria-pressed={isFeaturedSaved}
              onClick={() => toggleSavedQuote(featuredQuote.id)}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change whitespace-nowrap"
            >
              <Bookmark
                className={cn(
                  "w-4 h-4 shrink-0",
                  isFeaturedSaved && "fill-current",
                )}
                aria-hidden="true"
              />
              <span>{isFeaturedSaved ? "Saved" : "Save quote"}</span>
            </button>
          </div>
        </div>

        <blockquote className="font-headline text-headline-md md:text-headline-lg text-on-surface text-pretty max-w-3xl">
          {featuredQuote.text}
        </blockquote>

        <footer className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
          <cite className="not-italic font-body text-body-md text-on-surface-variant">
            — {featuredQuote.author}
          </cite>
          <span className="px-gutter-md py-1 rounded-full bg-surface-container-low font-label text-label-md text-primary">
            {featuredQuote.theme}
          </span>
        </footer>
      </section>

      <section className="flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="tablist"
            aria-label="Filter quotes by mood"
          >
            {filterOptions.map((opt) => {
              const isSelected = activeFilter === opt.key;
              return (
                <button
                  key={String(opt.key)}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(opt.key)}
                  className={cn(
                    "inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full border font-label text-label-md transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    isSelected
                      ? "bg-primary text-on-primary border-primary"
                      : "bg-surface-container-lowest text-on-surface border-outline-variant hover:bg-surface-container-low",
                  )}
                >
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>

          <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
            {displayedQuotes.length}{" "}
            {displayedQuotes.length === 1 ? "quote" : "quotes"}
          </span>
        </div>

        {displayedQuotes.length === 0 ? (
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
            <Bookmark
              className="w-7 h-7 text-on-surface-variant"
              aria-hidden="true"
            />
            <p className="font-body text-body-md text-on-surface-variant">
              No saved quotes yet. Bookmark any quote to keep it here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {displayedQuotes.map((q) => {
              const meta = MOODS[q.mood];
              const isSaved = savedQuoteIds.includes(q.id);
              return (
                <article
                  key={q.id}
                  className="bg-surface-container-lowest border border-outline-variant rounded-xl p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md h-full"
                >
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="inline-flex items-center gap-1.5 px-gutter-sm py-0.5 rounded-full bg-surface-container-low font-label text-label-md text-on-surface">
                      <span
                        className={cn(
                          "w-2 h-2 rounded-full inline-block shrink-0",
                          meta.bgClass,
                        )}
                      />
                      {q.theme}
                    </span>

                    <button
                      type="button"
                      aria-label={
                        isSaved ? "Remove from saved quotes" : "Save quote"
                      }
                      aria-pressed={isSaved}
                      onClick={() => toggleSavedQuote(q.id)}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-surface-container-low text-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <Bookmark
                        className={cn("w-4 h-4", isSaved && "fill-current")}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <blockquote className="font-body text-body-lg text-on-surface text-pretty">
                    {q.text}
                  </blockquote>

                  <footer className="flex items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
                    <cite className="not-italic font-body text-body-sm text-on-surface-variant">
                      — {q.author}
                    </cite>
                    <span className="font-label text-label-md text-on-surface-variant">
                      {meta.label}
                    </span>
                  </footer>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
