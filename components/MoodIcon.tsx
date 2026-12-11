"use client";

import { MoodScore } from "@/lib/store";
import { Annoyed, Frown, Laugh, Meh, Smile } from "lucide-react";

interface MoodIconProps {
  mood: MoodScore;
  className?: string;
}

export function MoodIcon({ mood, className = "w-5 h-5" }: MoodIconProps) {
  switch (mood) {
    case 5:
      return <Laugh className={className} aria-hidden="true" />;
    case 4:
      return <Smile className={className} aria-hidden="true" />;
    case 3:
      return <Meh className={className} aria-hidden="true" />;
    case 2:
      return <Frown className={className} aria-hidden="true" />;
    case 1:
      return <Annoyed className={className} aria-hidden="true" />;
  }
}
