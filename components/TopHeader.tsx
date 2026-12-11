"use client";

import {
  BarChart3,
  Droplet,
  LayoutDashboard,
  NotebookPen,
  Quote,
  Settings,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { useTidepool } from "@/components/TidepoolProvider";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { AvatarImage } from "@/components/Avatarimage";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/check-in", label: "Check-In", icon: NotebookPen },
  { href: "/trends", label: "Trends", icon: BarChart3 },
  { href: "/quotes", label: "Quotes", icon: Quote },
] as const;

export function TopHeader() {
  const pathname = usePathname();
  const { profile } = useTidepool();
  const isSettingsActive = pathname === "/settings";

  return (
    <header className="border-b border-outline-variant bg-surface-container-lowest">
      <div className="max-w-6xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-sm sm:gap-gutter-lg min-w-0">
          <Link
            href="/"
            className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
          >
            <div className="w-9 h-9 rounded-md bg-primary text-on-primary flex items-center justify-center shrink-0">
              <Droplet className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-headline-sm text-on-surface whitespace-nowrap">
                Tidepool
              </span>
              <span className="font-body text-body-sm text-on-surface-variant hidden md:inline whitespace-nowrap">
                Daily mood &amp; sleep journal
              </span>
            </div>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-gutter-xs overflow-x-auto"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "inline-flex items-center gap-gutter-xs px-gutter-sm sm:px-gutter-md py-1.5 rounded-full font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    isActive
                      ? "bg-surface-container text-primary"
                      : "text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface",
                  )}
                >
                  <Icon
                    className="w-4 h-4 hidden sm:inline shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <Link
            href="/settings"
            aria-current={isSettingsActive ? "page" : undefined}
            aria-label={
              isSettingsActive
                ? "Profile settings (current page)"
                : "Open profile settings"
            }
            className={cn(
              "inline-flex items-center gap-gutter-sm p-1 sm:pl-1.5 sm:pr-gutter-md sm:py-1.5 rounded-full border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change shrink-0 whitespace-nowrap",
              isSettingsActive
                ? "bg-surface-container border-primary text-primary"
                : "bg-surface-container-low border-outline-variant hover:bg-surface-container text-on-surface",
            )}
          >
            <AvatarImage
              src={profile.avatar}
              alt={profile.name}
              name={profile.name}
              className="w-7 h-7"
            />
            <span
              className={cn(
                "font-label text-label-md hidden sm:inline whitespace-nowrap",
                isSettingsActive ? "text-primary" : "text-on-surface",
              )}
            >
              {profile.name}
            </span>
            <Settings
              className={cn(
                "w-4 h-4 hidden sm:inline shrink-0",
                isSettingsActive ? "text-primary" : "text-on-surface-variant",
              )}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </header>
  );
}
