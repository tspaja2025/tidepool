"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";

interface AvatarImageProps {
  src: string;
  alt: string;
  name: string;
  className?: string;
}

export function AvatarImage({ src, alt, name, className }: AvatarImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasError = !src || failedSrc === src;

  const initials =
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("") || "TP";

  if (hasError) {
    return (
      <span
        aria-label={alt}
        className={cn(
          "inline-flex items-center justify-center rounded-full bg-primary text-on-primary font-label text-label-md select-none shrink-0",
          className,
        )}
      >
        {initials}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailedSrc(src)}
      className={cn("rounded-full object-cover shrink-0", className)}
    />
  );
}
