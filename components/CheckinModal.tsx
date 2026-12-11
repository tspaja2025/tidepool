"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTidepool } from "@/components/TidepoolProvider";
import { MoodRecord, MoodScore } from "@/lib/store";
import {
  CheckinErrors,
  CheckinFormFields,
} from "@/components/CheckinFormFields";
import { X } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";

interface CheckinModalProps {
  open: boolean;
  onClose: () => void;
  onSaved?: () => void;
}

interface CheckinModalDialogProps {
  today: MoodRecord;
  onClose: () => void;
  onSave: (entry: {
    mood: MoodScore;
    sleep: number;
    feelings: string[];
    reflection: string;
  }) => void;
}

function CheckinModalDialog({
  today,
  onClose,
  onSave,
}: CheckinModalDialogProps) {
  const shouldReduceMotion = useReducedMotion();
  const [mood, setMood] = useState<MoodScore | null>(today.mood);
  const [feelings, setFeelings] = useState<string[]>(() => [...today.feelings]);
  const [sleep, setSleep] = useState<string>(String(today.sleep));
  const [reflection, setReflection] = useState<string>(today.reflection);
  const [errors, setErrors] = useState<CheckinErrors>({});

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleToggleFeeling = (feeling: string) => {
    setFeelings((prev) =>
      prev.includes(feeling)
        ? prev.filter((f) => f !== feeling)
        : [...prev, feeling],
    );
    setErrors((prev) => ({ ...prev, feelings: undefined }));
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
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkin-modal-title"
      aria-describedby="checkin-modal-desc"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={shouldReduceMotion ? undefined : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={shouldReduceMotion ? undefined : { opacity: 0 }}
        transition={{ duration: 0.15 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#0D1D27]/45"
        aria-hidden="true"
      />

      <motion.div
        initial={
          shouldReduceMotion ? undefined : { opacity: 0, scale: 0.97, y: 8 }
        }
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={
          shouldReduceMotion ? undefined : { opacity: 0, scale: 0.97, y: 8 }
        }
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 rounded-xl bg-surface-container-lowest border border-outline-variant shadow-xl max-w-lg w-full text-on-surface overflow-hidden"
      >
        <form onSubmit={handleSubmit} noValidate className="flex flex-col">
          <header className="flex items-start justify-between gap-gutter-md p-gutter-lg border-b border-outline-variant">
            <div className="flex flex-col gap-gutter-xs">
              <h2
                id="checkin-modal-title"
                className="font-headline text-headline-md text-on-surface"
              >
                Log today&apos;s mood
              </h2>
              <p
                id="checkin-modal-desc"
                className="font-body text-body-sm text-on-surface-variant"
              >
                Saturday, {today.date} · Share how you feel and how you slept.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close check-in dialog"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-low text-on-surface hover:bg-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </header>

          <div className="p-gutter-lg max-h-[70vh] overflow-y-auto">
            <CheckinFormFields
              mood={mood}
              feelings={feelings}
              sleep={sleep}
              reflection={reflection}
              errors={errors}
              onMoodChange={(nextMood) => {
                setMood(nextMood);
                setErrors((prev) => ({ ...prev, mood: undefined }));
              }}
              onToggleFeeling={handleToggleFeeling}
              onSleepChange={(nextSleep) => {
                setSleep(nextSleep);
                setErrors((prev) => ({ ...prev, sleep: undefined }));
              }}
              onReflectionChange={(nextRef) => {
                setReflection(nextRef);
                if (nextRef.trim().length >= 5) {
                  setErrors((prev) => ({ ...prev, reflection: undefined }));
                }
              }}
            />
          </div>

          <footer className="flex items-center justify-end gap-gutter-sm px-gutter-lg py-gutter-md border-t border-outline-variant bg-surface">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center px-gutter-lg py-2.5 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant font-label text-label-lg hover:bg-surface-container-low transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center justify-center px-gutter-xl py-2.5 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Save check-in
            </button>
          </footer>
        </form>
      </motion.div>
    </div>
  );
}

export function CheckinModal({ open, onClose, onSaved }: CheckinModalProps) {
  const { records, updateTodayRecord } = useTidepool();
  const today = records[records.length - 1];

  return (
    <AnimatePresence>
      {open && (
        <CheckinModalDialog
          today={today}
          onClose={onClose}
          onSave={(entry) => {
            updateTodayRecord(entry);
            onSaved?.();
          }}
        />
      )}
    </AnimatePresence>
  );
}
