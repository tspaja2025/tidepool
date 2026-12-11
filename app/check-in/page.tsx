"use client";

import {
  CheckinErrors,
  CheckinFormFields,
} from "@/components/CheckinFormFields";
import { useTidepool } from "@/components/TidepoolProvider";
import {
  formatSleep,
  MoodRecord,
  MOODS,
  MoodScore,
  QUOTE_LIBRARY,
} from "@/lib/store";
import { cn } from "@/lib/utils";
import { CheckCircle2, Quote } from "lucide-react";
import { FormEvent, useState } from "react";

interface CheckInWorkbenchProps {
  records: MoodRecord[];
  onSave: (entry: {
    mood: MoodScore;
    sleep: number;
    feelings: string[];
    reflection: string;
  }) => void;
}

function CheckInWorkbench({ records, onSave }: CheckInWorkbenchProps) {
  const today = records[records.length - 1];
  const [mood, setMood] = useState<MoodScore | null>(today.mood);
  const [feelings, setFeelings] = useState<string[]>(() => [...today.feelings]);
  const [sleep, setSleep] = useState<string>(String(today.sleep));
  const [reflection, setReflection] = useState<string>(today.reflection);
  const [errors, setErrors] = useState<CheckinErrors>({});
  const [savedVisible, setSavedVisible] = useState(false);

  const activeQuoteMood: MoodScore = mood ?? 4;
  const activeMoodInfo = MOODS[activeQuoteMood];
  const liveQuote =
    QUOTE_LIBRARY.find((q) => q.mood === activeQuoteMood) ?? QUOTE_LIBRARY[0];

  const recentFive = records.slice(-5).reverse();

  const handleToggleFeeling = (feeling: string) => {
    setSavedVisible(false);
    setFeelings((prev) =>
      prev.includes(feeling)
        ? prev.filter((f) => f !== feeling)
        : [...prev, feeling],
    );
    setErrors((prev) => ({ ...prev, feelings: undefined }));
  };

  const handleClear = () => {
    setMood(null);
    setFeelings([]);
    setSleep("");
    setReflection("");
    setErrors({});
    setSavedVisible(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: CheckinErrors = {};

    if (!mood) {
      nextErrors.mood = "Choose a mood to continue.";
    }
    if (feelings.length === 0) {
      nextErrors.feelings = "Select at least one feeling.";
    }
    const sleepVal = parseFloat(sleep);
    if (Number.isNaN(sleepVal) || sleepVal < 0 || sleepVal > 24) {
      nextErrors.sleep = "Enter sleep hours between 0 and 24.";
    }
    const refVal = reflection.trim();
    if (refVal.length < 5) {
      nextErrors.reflection =
        "Write a brief reflection (at least 5 characters).";
    }

    if (Object.keys(nextErrors).length > 0 || !mood) {
      setErrors(nextErrors);
      return;
    }

    onSave({
      mood,
      sleep: sleepVal,
      feelings,
      reflection: refVal,
    });
    setErrors({});
    setSavedVisible(true);
  };

  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-page-margin py-gutter-xl flex flex-col gap-gutter-lg">
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <p className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
            Saturday, {today.date}, 2026
          </p>
          <h1 className="font-headline text-display-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Daily check-in log
          </h1>
        </div>

        {savedVisible && (
          <span
            role="status"
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-success-container text-on-success-container font-label text-label-md self-start sm:self-auto"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Today&apos;s check-in saved</span>
          </span>
        )}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm flex flex-col overflow-hidden"
        >
          <div className="p-gutter-lg flex flex-col gap-gutter-lg">
            <header className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-sm text-on-surface">
                How are you feeling today?
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Log your mood, feelings, sleep hours, and a short reflection.
              </p>
            </header>

            <CheckinFormFields
              mood={mood}
              feelings={feelings}
              sleep={sleep}
              reflection={reflection}
              errors={errors}
              onMoodChange={(nextMood) => {
                setMood(nextMood);
                setSavedVisible(false);
                setErrors((prev) => ({ ...prev, mood: undefined }));
              }}
              onToggleFeeling={handleToggleFeeling}
              onSleepChange={(nextSleep) => {
                setSleep(nextSleep);
                setSavedVisible(false);
                setErrors((prev) => ({ ...prev, sleep: undefined }));
              }}
              onReflectionChange={(nextRef) => {
                setReflection(nextRef);
                setSavedVisible(false);
                if (nextRef.trim().length >= 5) {
                  setErrors((prev) => ({ ...prev, reflection: undefined }));
                }
              }}
            />
          </div>

          <footer className="flex items-center justify-end gap-gutter-sm px-gutter-lg py-gutter-md border-t border-outline-variant bg-surface">
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center justify-center px-gutter-lg py-2.5 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant font-label text-label-lg hover:bg-surface-container-low transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Clear form
            </button>
            <button
              type="submit"
              className="inline-flex items-center justify-center px-gutter-xl py-2.5 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Save check-in
            </button>
          </footer>
        </form>

        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <aside className="bg-surface-container-low border border-outline-variant rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="inline-flex items-center gap-gutter-xs font-label text-label-md text-primary">
                <Quote className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Quote for selected mood</span>
              </span>
              <span className="px-gutter-sm py-0.5 rounded-full bg-surface-container-lowest border border-outline-variant font-label text-label-md text-on-surface-variant whitespace-nowrap">
                {activeMoodInfo.label}
              </span>
            </div>

            <blockquote className="font-headline text-headline-sm text-on-surface text-pretty">
              {liveQuote.text}
            </blockquote>

            <cite className="not-italic font-body text-body-sm text-on-surface-variant">
              — {liveQuote.author}
            </cite>
          </aside>

          <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-headline text-headline-sm text-on-surface">
                Recent entries
              </h2>
              <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                Last 5 days
              </span>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              {recentFive.map((rec, idx) => {
                const info = MOODS[rec.mood];
                return (
                  <article
                    key={rec.date}
                    className="p-gutter-md rounded-lg bg-surface-container-low border border-outline-variant flex flex-col gap-gutter-xs"
                  >
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <div className="flex items-center gap-gutter-sm">
                        <span
                          className={cn(
                            "w-2.5 h-2.5 rounded-full inline-block shrink-0",
                            info.bgClass,
                          )}
                        />
                        <span className="font-label text-label-md text-on-surface">
                          {rec.date}
                          {idx === 0 ? " (Today)" : ""} · {info.label}
                        </span>
                      </div>
                      <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                        {formatSleep(rec.sleep)}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                      {rec.reflection}
                    </p>
                  </article>
                );
              })}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

export default function CheckInPage() {
  const { records, hydrated, updateTodayRecord } = useTidepool();
  return (
    <CheckInWorkbench
      key={hydrated ? "hydrated" : "ssr"}
      records={records}
      onSave={updateTodayRecord}
    />
  );
}
