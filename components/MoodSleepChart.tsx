"use client";

import {
  formatNumericDate,
  formatShortDay,
  MOOD_SCORES_DESC,
  MoodRecord,
  MOODS,
} from "@/lib/store";
import { cn } from "@/lib/utils";
import { MoodIcon } from "@/components/MoodIcon";

export type ChartMode = "sleep-mood" | "mood-only";

interface MoodSleepChartProps {
  records: MoodRecord[];
  selectedIndex: number;
  onSelectIndex: (index: number) => void;
  mode?: ChartMode;
  heightClass?: string;
  barMaxWidthClass?: string;
}

export function MoodLegend() {
  return (
    <div
      className="flex flex-wrap items-center gap-gutter-sm"
      aria-label="Mood color legend"
    >
      {MOOD_SCORES_DESC.map((score) => {
        const info = MOODS[score];
        return (
          <span
            key={score}
            className="inline-flex items-center gap-1 font-body text-body-sm text-on-surface-variant"
          >
            <span
              className={cn(
                "w-2.5 h-2.5 rounded-full inline-block",
                info.bgClass,
              )}
            />
            {info.label}
          </span>
        );
      })}
    </div>
  );
}

export function MoodSleepChart({
  records,
  selectedIndex,
  onSelectIndex,
  mode = "sleep-mood",
  heightClass = "h-48",
  barMaxWidthClass = "max-w-8",
}: MoodSleepChartProps) {
  const yLabels =
    mode === "sleep-mood"
      ? ["10h", "7h", "4h", "0h"]
      : ["5/5", "4/5", "2/5", "1/5"];

  return (
    <div className="flex gap-gutter-sm items-end pt-gutter-sm">
      <div
        className={cn(
          "flex flex-col justify-between pb-6 pr-gutter-xs text-right font-mono text-mono-sm text-on-surface-variant tabular-nums select-none",
          heightClass,
        )}
        aria-hidden="true"
      >
        {yLabels.map((lbl) => (
          <span key={lbl}>{lbl}</span>
        ))}
      </div>

      <div
        className={cn(
          "flex-1 grid grid-cols-11 gap-gutter-xs sm:gap-gutter-sm items-end",
          heightClass,
        )}
        role="listbox"
        aria-label="11 most recent mood and sleep records"
      >
        {records.map((rec, idx) => {
          const moodInfo = MOODS[rec.mood];
          const isSelected = idx === selectedIndex;
          const heightPct =
            mode === "sleep-mood"
              ? Math.min(100, Math.max(18, Math.round((rec.sleep / 10) * 100)))
              : Math.min(100, Math.max(20, Math.round((rec.mood / 5) * 100)));

          return (
            <button
              key={rec.date}
              type="button"
              role="option"
              aria-selected={isSelected}
              aria-label={`${rec.date}: ${moodInfo.label}, ${rec.sleep} hours sleep`}
              onClick={() => onSelectIndex(idx)}
              className="flex flex-col items-center justify-end h-full gap-1.5 group focus-visible:outline-none"
            >
              <div className="w-full flex-1 flex items-end justify-center">
                <div
                  style={{ height: `${heightPct}%` }}
                  className={cn(
                    "w-full rounded-t-md flex flex-col items-center justify-start pt-1.5 transition-all duration-state-change",
                    barMaxWidthClass,
                    moodInfo.bgClass,
                    isSelected
                      ? "ring-2 ring-primary ring-offset-2 opacity-100"
                      : "opacity-80 group-hover:opacity-100",
                  )}
                >
                  <MoodIcon
                    mood={rec.mood}
                    className="w-3.5 h-3.5 text-on-primary"
                  />
                </div>
              </div>
              <span
                className={cn(
                  "font-mono text-mono-sm tabular-nums",
                  isSelected
                    ? "text-primary font-bold"
                    : "text-on-surface-variant",
                )}
              >
                <span className="sm:hidden">{formatShortDay(rec.date)}</span>
                <span className="hidden sm:inline">
                  {formatNumericDate(rec.date)}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
