"use client";

import {
  FEELINGS,
  formatSleep,
  MOOD_SCORES_DESC,
  MOODS,
  MoodScore,
  SLEEP_PRESETS,
} from "@/lib/store";
import { Check, Moon } from "lucide-react";
import { MoodIcon } from "@/components/MoodIcon";
import { cn } from "@/lib/utils";

export interface CheckinErrors {
  mood?: string;
  feelings?: string;
  sleep?: string;
  reflection?: string;
}

interface CheckinFormFieldsProps {
  mood: MoodScore | null;
  feelings: string[];
  sleep: string;
  reflection: string;
  errors: CheckinErrors;
  onMoodChange: (mood: MoodScore) => void;
  onToggleFeeling: (feeling: string) => void;
  onSleepChange: (sleep: string) => void;
  onReflectionChange: (reflection: string) => void;
}

export function CheckinFormFields({
  mood,
  feelings,
  sleep,
  reflection,
  errors,
  onMoodChange,
  onToggleFeeling,
  onSleepChange,
  onReflectionChange,
}: CheckinFormFieldsProps) {
  return (
    <div className="flex flex-col gap-gutter-md">
      <fieldset className="flex flex-col gap-gutter-xs">
        <legend className="font-label text-label-md text-on-surface mb-1">
          How is your mood today?
        </legend>
        <div className="grid grid-cols-5 gap-gutter-xs">
          {MOOD_SCORES_DESC.map((score) => {
            const info = MOODS[score];
            const selected = mood === score;
            return (
              <button
                key={score}
                type="button"
                aria-pressed={selected}
                onClick={() => onMoodChange(score)}
                className={cn(
                  "flex flex-col items-center gap-1 p-gutter-sm rounded-md border transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  selected
                    ? "border-primary bg-surface-container-low ring-1 ring-primary"
                    : "border-outline-variant bg-surface-container-lowest hover:bg-surface-container-low",
                )}
              >
                <MoodIcon
                  mood={score}
                  className={cn(
                    "w-6 h-6",
                    selected ? "text-primary" : "text-on-surface-variant",
                  )}
                />
                <span className="font-label text-label-md text-on-surface text-center leading-tight">
                  {info.label}
                </span>
              </button>
            );
          })}
        </div>
        {errors.mood && (
          <span role="alert" className="font-body text-body-sm text-error">
            {errors.mood}
          </span>
        )}
      </fieldset>

      <fieldset className="flex flex-col gap-gutter-xs">
        <legend className="font-label text-label-md text-on-surface mb-1">
          Which feelings fit best? (pick 1 or more)
        </legend>
        <div className="flex flex-wrap gap-gutter-xs">
          {FEELINGS.map((feeling) => {
            const selected = feelings.includes(feeling);
            return (
              <button
                key={feeling}
                type="button"
                aria-pressed={selected}
                onClick={() => onToggleFeeling(feeling)}
                className={cn(
                  "inline-flex items-center gap-1 px-gutter-md py-1.5 rounded-full border font-label text-label-md transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  selected
                    ? "bg-primary text-on-primary border-primary"
                    : "bg-surface-container-low text-on-surface border-outline-variant hover:bg-surface-container",
                )}
              >
                {selected && (
                  <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                )}
                <span>{feeling}</span>
              </button>
            );
          })}
        </div>
        {errors.feelings && (
          <span role="alert" className="font-body text-body-sm text-error">
            {errors.feelings}
          </span>
        )}
      </fieldset>

      <label className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-md text-on-surface">
          Hours slept last night
        </span>
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <div className="relative flex items-center w-36">
            <Moon
              className="w-4 h-4 absolute left-3 text-on-surface-variant pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="number"
              step="0.5"
              min="0"
              max="24"
              placeholder="7.5"
              value={sleep}
              aria-invalid={errors.sleep ? "true" : undefined}
              onChange={(e) => onSleepChange(e.target.value)}
              className="w-full rounded-md border border-outline-variant bg-surface-container-lowest pl-10 pr-gutter-sm py-2 font-mono text-mono-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap items-center gap-gutter-xs">
            {SLEEP_PRESETS.map((preset) => {
              const isSelected = parseFloat(sleep) === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => onSleepChange(String(preset))}
                  className={cn(
                    "px-gutter-sm py-1.5 rounded-full border font-mono text-mono-sm transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    isSelected
                      ? "bg-primary text-on-primary border-primary"
                      : "bg-surface-container-low border-outline-variant text-on-surface hover:bg-surface-container",
                  )}
                >
                  {formatSleep(preset)}
                </button>
              );
            })}
          </div>
        </div>
        {errors.sleep && (
          <span role="alert" className="font-body text-body-sm text-error">
            {errors.sleep}
          </span>
        )}
      </label>

      <label className="flex flex-col gap-gutter-xs">
        <div className="flex items-center justify-between">
          <span className="font-label text-label-md text-on-surface">
            Daily reflection
          </span>
          <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
            {reflection.length} / 240
          </span>
        </div>
        <textarea
          rows={3}
          maxLength={240}
          placeholder="What shaped your mood or energy today?"
          value={reflection}
          aria-invalid={errors.reflection ? "true" : undefined}
          onChange={(e) => onReflectionChange(e.target.value)}
          className="w-full rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-md font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
        />
        {errors.reflection && (
          <span role="alert" className="font-body text-body-sm text-error">
            {errors.reflection}
          </span>
        )}
      </label>
    </div>
  );
}
