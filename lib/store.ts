export type MoodScore = 1 | 2 | 3 | 4 | 5;

export interface MoodQuote {
  id: string;
  mood: MoodScore;
  theme: string;
  text: string;
  author: string;
}

export interface MoodMeta {
  score: MoodScore;
  label: string;
  bgClass: string;
}

export interface MoodRecord {
  date: string;
  mood: MoodScore;
  sleep: number;
  feelings: string[];
  reflection: string;
}

export interface UserProfile {
  name: string;
  avatar: string;
}

export interface JournalPreferences {
  eveningReminder: boolean;
  showDashboardQuote: boolean;
}

export interface AvatarPreset {
  id: string;
  label: string;
  ariaLabel: string;
  alt: string;
  url: string;
}

export const MOOD_SCORES_DESC: MoodScore[] = [5, 4, 3, 2, 1];

export const MOODS: Record<MoodScore, MoodMeta> = {
  5: {
    score: 5,
    label: "Very Happy",
    bgClass: "bg-mood-very-happy",
  },
  4: {
    score: 4,
    label: "Happy",
    bgClass: "bg-mood-happy",
  },
  3: {
    score: 3,
    label: "Neutral",
    bgClass: "bg-mood-neutral",
  },
  2: {
    score: 2,
    label: "Sad",
    bgClass: "bg-mood-sad",
  },
  1: {
    score: 1,
    label: "Very Sad",
    bgClass: "bg-mood-very-sad",
  },
};

export const FEELINGS: string[] = [
  "Calm",
  "Grateful",
  "Energized",
  "Focused",
  "Content",
  "Tired",
  "Anxious",
  "Overwhelmed",
  "Restless",
  "Lonely",
];

export const SLEEP_PRESETS: number[] = [5.5, 6.5, 7.5, 8.5];

export const DEFAULT_RECORDS: MoodRecord[] = [
  {
    date: "Nov 25",
    mood: 3,
    sleep: 6.5,
    feelings: ["Focused", "Tired"],
    reflection: "Long evening in the lab wrapping up data tables before break.",
  },
  {
    date: "Nov 26",
    mood: 2,
    sleep: 5.5,
    feelings: ["Anxious", "Tired"],
    reflection: "Slept late worrying about seminar presentation slides.",
  },
  {
    date: "Nov 27",
    mood: 4,
    sleep: 7.5,
    feelings: ["Grateful", "Calm"],
    reflection:
      "Presentation went smoothly; shared coffee with Maya afterward.",
  },
  {
    date: "Nov 28",
    mood: 3,
    sleep: 7.0,
    feelings: ["Content"],
    reflection: "Quiet reading day at the library with rain outside.",
  },
  {
    date: "Nov 29",
    mood: 4,
    sleep: 8.0,
    feelings: ["Energized", "Grateful"],
    reflection: "Morning run and cooked dinner with roommates.",
  },
  {
    date: "Nov 30",
    mood: 3,
    sleep: 6.0,
    feelings: ["Restless", "Tired"],
    reflection: "Tossed and turned a bit thinking about Monday deadlines.",
  },
  {
    date: "Dec 1",
    mood: 4,
    sleep: 7.5,
    feelings: ["Focused", "Calm"],
    reflection: "Solid writing sprint in the morning; felt in flow.",
  },
  {
    date: "Dec 2",
    mood: 2,
    sleep: 6.0,
    feelings: ["Overwhelmed", "Tired"],
    reflection: "Too many overlapping meetings and skipped my afternoon walk.",
  },
  {
    date: "Dec 3",
    mood: 5,
    sleep: 8.5,
    feelings: ["Grateful", "Energized", "Content"],
    reflection:
      "Advisor loved the chapter outline. Celebrated with a full night of rest.",
  },
  {
    date: "Dec 4",
    mood: 4,
    sleep: 7.5,
    feelings: ["Calm", "Focused"],
    reflection: "Steady progress on citations and an early lights-out.",
  },
  {
    date: "Dec 5",
    mood: 4,
    sleep: 7.5,
    feelings: ["Calm", "Focused", "Grateful"],
    reflection:
      "Finished my thesis lit-review draft before noon and took a slow walk along the bay. Feeling clear-headed and steady.",
  },
];

export const QUOTE_LIBRARY: MoodQuote[] = [
  // Very Happy (5)
  {
    id: "vh-1",
    mood: 5,
    theme: "Gratitude",
    text: '"Happiness is not something ready made. It comes from your own actions."',
    author: "Dalai Lama",
  },
  {
    id: "vh-2",
    mood: 5,
    theme: "Presence",
    text: '"When you arise in the morning, think of what a precious privilege it is to be alive."',
    author: "Marcus Aurelius",
  },
  {
    id: "vh-3",
    mood: 5,
    theme: "Vitality",
    text: '"The purpose of our lives is to be happy and to share that light with those around us."',
    author: "Dalai Lama",
  },
  {
    id: "vh-4",
    mood: 5,
    theme: "Momentum",
    text: '"Enjoy the little things, for one day you may look back and realize they were the big things."',
    author: "Robert Brault",
  },

  // Happy (4)
  {
    id: "h-1",
    mood: 4,
    theme: "Inner joy",
    text: '"Joy is not in things; it is in us."',
    author: "Richard Wagner",
  },
  {
    id: "h-2",
    mood: 4,
    theme: "Mindfulness",
    text: '"The present moment is filled with joy and happiness. If you are attentive, you will see it."',
    author: "Thich Nhat Hanh",
  },
  {
    id: "h-3",
    mood: 4,
    theme: "Clarity",
    text: '"Happiness is when what you think, what you say, and what you do are in harmony."',
    author: "Mahatma Gandhi",
  },
  {
    id: "h-4",
    mood: 4,
    theme: "Calm",
    text: '"Adopt the pace of nature: her secret is patience."',
    author: "Ralph Waldo Emerson",
  },

  // Neutral (3)
  {
    id: "n-1",
    mood: 3,
    theme: "Stillness",
    text: '"Quiet minds cannot be perplexed or frightened, but go on in fortune or misfortune at their own private pace."',
    author: "Robert Louis Stevenson",
  },
  {
    id: "n-2",
    mood: 3,
    theme: "Balance",
    text: '"Stillness is where creativity and solutions to problems are found."',
    author: "Eckhart Tolle",
  },
  {
    id: "n-3",
    mood: 3,
    theme: "Perspective",
    text: '"Nothing is worth more than this day. You cannot relive yesterday."',
    author: "Johann Wolfgang von Goethe",
  },
  {
    id: "n-4",
    mood: 3,
    theme: "Rhythm",
    text: '"Almost everything will work again if you unplug it for a few minutes, including you."',
    author: "Anne Lamott",
  },

  // Sad (2)
  {
    id: "s-1",
    mood: 2,
    theme: "Hope",
    text: '"Even the darkest night will end and the sun will rise."',
    author: "Victor Hugo",
  },
  {
    id: "s-2",
    mood: 2,
    theme: "Self-kindness",
    text: '"Be gentle with yourself. You are doing the best you can with the energy you have today."',
    author: "Unknown",
  },
  {
    id: "s-3",
    mood: 2,
    theme: "Patience",
    text: '"Feelings are much like waves: we cannot stop them from coming, but we can choose which one to surf."',
    author: "Jonatan Mårtensson",
  },
  {
    id: "s-4",
    mood: 2,
    theme: "Rest",
    text: '"Rest is not idleness, and to lie sometimes on the grass under trees is by no means a waste of time."',
    author: "John Lubbock",
  },

  // Very Sad (1)
  {
    id: "vs-1",
    mood: 1,
    theme: "Courage",
    text: '"You don’t have to see the whole staircase, just take the first step."',
    author: "Martin Luther King Jr.",
  },
  {
    id: "vs-2",
    mood: 1,
    theme: "Resilience",
    text: '"Out of difficulties grow miracles."',
    author: "Jean de La Bruyère",
  },
  {
    id: "vs-3",
    mood: 1,
    theme: "Compassion",
    text: '"Promise me you’ll always remember: you’re braver than you believe, and stronger than you seem."',
    author: "A. A. Milne",
  },
  {
    id: "vs-4",
    mood: 1,
    theme: "Anchor",
    text: '"Breathe. It’s just a bad day, not a bad life."',
    author: "Unknown",
  },
];

export const AVATAR_PRESETS: AvatarPreset[] = [
  {
    id: "portrait",
    label: "Portrait",
    ariaLabel: "Portrait avatar",
    alt: "portrait",
    url: "https://avatars.githubusercontent.com/u/213942709?v=4",
  },
  {
    id: "coastal",
    label: "Coastal",
    ariaLabel: "Coastal wave avatar",
    alt: "Coastal wave illustration",
    url: "https://avatars.githubusercontent.com/u/213942709?v=4",
  },
  {
    id: "botanical",
    label: "Botanical",
    ariaLabel: "Botanical leaf avatar",
    alt: "Botanical illustration",
    url: "https://avatars.githubusercontent.com/u/213942709?v=4",
  },
];

export const DEFAULT_PROFILE: UserProfile = {
  name: "TSPAJA",
  avatar: AVATAR_PRESETS[0].url,
};

export const DEFAULT_SAVED_QUOTES: string[] = ["h-1", "n-2"];

export const DEFAULT_PREFERENCES: JournalPreferences = {
  eveningReminder: true,
  showDashboardQuote: true,
};

export function formatSleep(hours: number): string {
  return `${hours.toFixed(1).replace(/\.0$/, "")}h`;
}

export function formatShortDay(dateStr: string): string {
  return dateStr.replace(
    /^(Nov|Dec|Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct)\s+/,
    "",
  );
}

export function formatNumericDate(dateStr: string): string {
  return dateStr.replace("Nov ", "11/").replace("Dec ", "12/");
}

export function computePastVsPrevious(records: MoodRecord[]) {
  const past5 = records.slice(-5);
  const prev5 = records.slice(-10, -5);
  const safePast = past5.length > 0 ? past5 : records;
  const safePrev = prev5.length > 0 ? prev5 : safePast;

  const avgMoodPast =
    safePast.reduce((sum, r) => sum + r.mood, 0) / safePast.length;
  const avgMoodPrev =
    safePrev.reduce((sum, r) => sum + r.mood, 0) / safePrev.length;
  const moodDelta = avgMoodPast - avgMoodPrev;

  const avgSleepPast =
    safePast.reduce((sum, r) => sum + r.sleep, 0) / safePast.length;
  const avgSleepPrev =
    safePrev.reduce((sum, r) => sum + r.sleep, 0) / safePrev.length;
  const sleepDelta = avgSleepPast - avgSleepPrev;

  const roundedMoodKey = Math.min(
    5,
    Math.max(1, Math.round(avgMoodPast)),
  ) as MoodScore;

  return {
    avgMoodPast,
    avgMoodPrev,
    moodDelta,
    avgSleepPast,
    avgSleepPrev,
    sleepDelta,
    roundedMoodKey,
  };
}

export function computeFeelingCounts(
  records: MoodRecord[],
): Array<[string, number]> {
  const counts: Record<string, number> = {};
  records.forEach((record) => {
    record.feelings.forEach((feeling) => {
      counts[feeling] = (counts[feeling] || 0) + 1;
    });
  });
  return Object.entries(counts).sort((a, b) => b[1] - a[1]);
}
