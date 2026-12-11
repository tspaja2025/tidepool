"use client";

import {
  DEFAULT_PREFERENCES,
  DEFAULT_PROFILE,
  DEFAULT_RECORDS,
  DEFAULT_SAVED_QUOTES,
  JournalPreferences,
  MoodRecord,
  MoodScore,
  UserProfile,
} from "@/lib/store";
import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
} from "react";

const STORAGE_KEYS = {
  records: "tidepool_records",
  profile: "tidepool_profile",
  savedQuotes: "tidepool_saved_quotes",
  preferences: "tidepool_preferences",
} as const;

interface StoreState {
  records: MoodRecord[];
  profile: UserProfile;
  savedQuoteIds: string[];
  preferences: JournalPreferences;
  hydrated: boolean;
}

const SERVER_SNAPSHOT: StoreState = {
  records: DEFAULT_RECORDS,
  profile: DEFAULT_PROFILE,
  savedQuoteIds: DEFAULT_SAVED_QUOTES,
  preferences: DEFAULT_PREFERENCES,
  hydrated: false,
};

let cachedClientSnapshot: StoreState | null = null;
const listeners = new Set<() => void>();

function readClientSnapshot(): StoreState {
  if (typeof window === "undefined") {
    return SERVER_SNAPSHOT;
  }
  if (cachedClientSnapshot) {
    return cachedClientSnapshot;
  }

  let records = DEFAULT_RECORDS;
  let profile = DEFAULT_PROFILE;
  let savedQuoteIds = DEFAULT_SAVED_QUOTES;
  let preferences = DEFAULT_PREFERENCES;

  try {
    const savedRecords = localStorage.getItem(STORAGE_KEYS.records);
    if (savedRecords) {
      const parsed = JSON.parse(savedRecords);
      if (Array.isArray(parsed) && parsed.length > 0) {
        records = parsed;
      }
    }

    const savedProfile = localStorage.getItem(STORAGE_KEYS.profile);
    if (savedProfile) {
      const parsed = JSON.parse(savedProfile);
      if (
        parsed &&
        typeof parsed.name === "string" &&
        typeof parsed.avatar === "string"
      ) {
        profile = parsed;
      }
    }

    const savedQuotes = localStorage.getItem(STORAGE_KEYS.savedQuotes);
    if (savedQuotes) {
      const parsed = JSON.parse(savedQuotes);
      if (Array.isArray(parsed)) {
        savedQuoteIds = parsed;
      }
    }

    const savedPrefs = localStorage.getItem(STORAGE_KEYS.preferences);
    if (savedPrefs) {
      const parsed = JSON.parse(savedPrefs);
      if (parsed && typeof parsed === "object") {
        preferences = {
          eveningReminder:
            typeof parsed.eveningReminder === "boolean"
              ? parsed.eveningReminder
              : DEFAULT_PREFERENCES.eveningReminder,
          showDashboardQuote:
            typeof parsed.showDashboardQuote === "boolean"
              ? parsed.showDashboardQuote
              : DEFAULT_PREFERENCES.showDashboardQuote,
        };
      }
    }
  } catch {}

  cachedClientSnapshot = {
    records,
    profile,
    savedQuoteIds,
    preferences,
    hydrated: true,
  };
  return cachedClientSnapshot;
}

function emitChange(next: StoreState) {
  cachedClientSnapshot = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const handleStorage = () => {
    cachedClientSnapshot = null;
    listener();
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function getServerSnapshot(): StoreState {
  return SERVER_SNAPSHOT;
}

interface TidepoolContextValue extends StoreState {
  updateTodayRecord: (entry: {
    mood: MoodScore;
    sleep: number;
    feelings: string[];
    reflection: string;
  }) => void;
  updateProfile: (nextProfile: UserProfile) => void;
  toggleSavedQuote: (quoteId: string) => void;
  updatePreferences: (nextPreferences: Partial<JournalPreferences>) => void;
}

const TidepoolContext = createContext<TidepoolContextValue | null>(null);

export function TidepoolProvider({ children }: { children: React.ReactNode }) {
  const state = useSyncExternalStore(
    subscribe,
    readClientSnapshot,
    getServerSnapshot,
  );

  const updateTodayRecord = useCallback(
    (entry: {
      mood: MoodScore;
      sleep: number;
      feelings: string[];
      reflection: string;
    }) => {
      const current = readClientSnapshot();
      const nextRecords = [...current.records];
      const lastIdx = nextRecords.length - 1;
      const currentDate = nextRecords[lastIdx]?.date ?? "Dec 5";
      nextRecords[lastIdx] = {
        date: currentDate,
        mood: entry.mood,
        sleep: Math.round(entry.sleep * 2) / 2,
        feelings: [...entry.feelings],
        reflection: entry.reflection,
      };
      try {
        localStorage.setItem(STORAGE_KEYS.records, JSON.stringify(nextRecords));
      } catch {}
      emitChange({ ...current, records: nextRecords });
    },
    [],
  );

  const updateProfile = useCallback((nextProfile: UserProfile) => {
    const current = readClientSnapshot();
    try {
      localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(nextProfile));
    } catch {}
    emitChange({ ...current, profile: nextProfile });
  }, []);

  const toggleSavedQuote = useCallback((quoteId: string) => {
    const current = readClientSnapshot();
    const nextSaved = current.savedQuoteIds.includes(quoteId)
      ? current.savedQuoteIds.filter((id) => id !== quoteId)
      : [...current.savedQuoteIds, quoteId];
    try {
      localStorage.setItem(STORAGE_KEYS.savedQuotes, JSON.stringify(nextSaved));
    } catch {}
    emitChange({ ...current, savedQuoteIds: nextSaved });
  }, []);

  const updatePreferences = useCallback(
    (patch: Partial<JournalPreferences>) => {
      const current = readClientSnapshot();
      const nextPreferences = { ...current.preferences, ...patch };
      try {
        localStorage.setItem(
          STORAGE_KEYS.preferences,
          JSON.stringify(nextPreferences),
        );
      } catch {}
      emitChange({ ...current, preferences: nextPreferences });
    },
    [],
  );

  return (
    <TidepoolContext.Provider
      value={{
        ...state,
        updateTodayRecord,
        updateProfile,
        toggleSavedQuote,
        updatePreferences,
      }}
    >
      {children}
    </TidepoolContext.Provider>
  );
}

export function useTidepool() {
  const ctx = useContext(TidepoolContext);
  if (!ctx) {
    throw new Error("useTidepool must be used inside a TidepoolProvider");
  }
  return ctx;
}
