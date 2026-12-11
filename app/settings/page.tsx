"use client";

import { AvatarImage } from "@/components/Avatarimage";
import { useTidepool } from "@/components/TidepoolProvider";
import { AVATAR_PRESETS, JournalPreferences, UserProfile } from "@/lib/store";
import { cn } from "@/lib/utils";
import { CheckCircle2 } from "lucide-react";
import { ChangeEvent, FormEvent, useState } from "react";

interface SettingsWorkbenchProps {
  recordCount: number;
  profile: UserProfile;
  preferences: JournalPreferences;
  onSaveProfile: (next: UserProfile) => void;
  onUpdatePreferences: (patch: Partial<JournalPreferences>) => void;
}

function SettingsWorkbench({
  recordCount,
  profile,
  preferences,
  onSaveProfile,
  onUpdatePreferences,
}: SettingsWorkbenchProps) {
  const [nameDraft, setNameDraft] = useState(profile.name);
  const [avatarDraft, setAvatarDraft] = useState(profile.avatar);
  const [nameError, setNameError] = useState<string | null>(null);
  const [savedToast, setSavedToast] = useState(false);

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === "string") {
        setAvatarDraft(ev.target.result);
        setSavedToast(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDiscard = () => {
    setNameDraft(profile.name);
    setAvatarDraft(profile.avatar);
    setNameError(null);
    setSavedToast(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = nameDraft.trim();
    if (trimmed.length < 2) {
      setNameError("Enter a display name (at least 2 characters).");
      return;
    }
    onSaveProfile({
      name: trimmed,
      avatar: avatarDraft,
    });
    setNameError(null);
    setSavedToast(true);
  };

  return (
    <main className="flex-1 max-w-4xl w-full mx-auto px-page-margin py-gutter-xl flex flex-col gap-gutter-lg">
      <section className="flex flex-col gap-gutter-xs">
        <p className="font-mono text-mono-sm text-on-surface-variant">
          Account &amp; personalization
        </p>
        <h1 className="font-headline text-display-lg-mobile md:text-headline-lg text-on-surface text-balance">
          Profile settings
        </h1>
      </section>

      <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-gutter-lg shadow-sm flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md">
          <AvatarImage
            src={avatarDraft}
            alt={profile.name}
            name={nameDraft || profile.name}
            className="w-16 h-16 border border-outline-variant"
          />
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-md text-on-surface">
              {profile.name}
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              {recordCount} daily check-ins logged · Coastal Calm theme
            </p>
          </div>
        </div>

        {savedToast && (
          <span
            role="status"
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-success-container text-on-success-container font-label text-label-md"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Profile saved</span>
          </span>
        )}
      </section>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm flex flex-col overflow-hidden"
      >
        <div className="p-gutter-lg flex flex-col gap-gutter-lg">
          <header className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-sm text-on-surface">
              Display name &amp; avatar
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Update how your name and photo appear across your dashboard,
              trends, and quotes.
            </p>
          </header>

          <label className="flex flex-col gap-gutter-xs max-w-md">
            <span className="font-label text-label-md text-on-surface">
              Display name
            </span>
            <input
              type="text"
              value={nameDraft}
              placeholder="Enter your display name"
              aria-describedby="settings-name-hint"
              aria-invalid={nameError ? "true" : undefined}
              onChange={(e) => {
                setNameDraft(e.target.value);
                setSavedToast(false);
                if (e.target.value.trim().length >= 2) {
                  setNameError(null);
                }
              }}
              className="w-full rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-md py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
            <span
              id="settings-name-hint"
              className="font-body text-body-sm text-on-surface-variant"
            >
              Used in your daily greeting and header badge.
            </span>
            {nameError && (
              <span role="alert" className="font-body text-body-sm text-error">
                {nameError}
              </span>
            )}
          </label>

          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-on-surface">
              Choose an avatar preset
            </span>
            <div className="flex flex-wrap items-center gap-gutter-md">
              {AVATAR_PRESETS.map((preset) => {
                const isSelected = avatarDraft === preset.url;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    aria-label={preset.ariaLabel}
                    aria-pressed={isSelected}
                    onClick={() => {
                      setAvatarDraft(preset.url);
                      setSavedToast(false);
                    }}
                    className={cn(
                      "flex items-center gap-gutter-sm p-1.5 pr-gutter-md rounded-full border-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change",
                      isSelected
                        ? "border-primary bg-surface-container-low"
                        : "border-outline-variant bg-surface-container-lowest hover:bg-surface-container-low",
                    )}
                  >
                    <AvatarImage
                      src={preset.url}
                      alt={preset.alt}
                      name={preset.label}
                      className="w-10 h-10"
                    />
                    <span className="font-label text-label-md text-on-surface">
                      {preset.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <label className="flex flex-col gap-gutter-xs max-w-md">
            <span className="font-label text-label-md text-on-surface">
              Or upload a custom photo
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="block w-full font-body text-body-sm text-on-surface-variant file:mr-gutter-md file:py-2 file:px-gutter-md file:rounded-full file:border file:border-outline-variant file:font-label file:text-label-md file:bg-surface-container-low file:text-on-surface hover:file:bg-surface-container"
            />
          </label>
        </div>

        <footer className="flex items-center justify-end gap-gutter-sm px-gutter-lg py-gutter-md border-t border-outline-variant bg-surface">
          <button
            type="button"
            onClick={handleDiscard}
            className="inline-flex items-center justify-center px-gutter-lg py-2.5 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant font-label text-label-lg hover:bg-surface-container-low transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Discard changes
          </button>
          <button
            type="submit"
            className="inline-flex items-center justify-center px-gutter-xl py-2.5 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Save profile
          </button>
        </footer>
      </form>

      <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-sm text-on-surface">
          Journal preferences
        </h2>

        <label className="flex items-center justify-between gap-gutter-md py-gutter-xs border-b border-outline-variant cursor-pointer">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-on-surface">
              Evening check-in reminder
            </span>
            <span className="font-body text-body-sm text-on-surface-variant">
              Gentle prompt at 8:30 PM if today&apos;s mood hasn&apos;t been
              logged
            </span>
          </div>
          <input
            type="checkbox"
            checked={preferences.eveningReminder}
            onChange={(e) =>
              onUpdatePreferences({ eveningReminder: e.target.checked })
            }
            className="w-5 h-5 rounded-sm border-outline-variant text-primary accent-primary focus:ring-primary shrink-0"
          />
        </label>

        <label className="flex items-center justify-between gap-gutter-md py-gutter-xs cursor-pointer">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-on-surface">
              Show mood-matched quote on dashboard
            </span>
            <span className="font-body text-body-sm text-on-surface-variant">
              Display a curated reflection quote beside today&apos;s check-in
            </span>
          </div>
          <input
            type="checkbox"
            checked={preferences.showDashboardQuote}
            onChange={(e) =>
              onUpdatePreferences({ showDashboardQuote: e.target.checked })
            }
            className="w-5 h-5 rounded-sm border-outline-variant text-primary accent-primary focus:ring-primary shrink-0"
          />
        </label>
      </section>
    </main>
  );
}

export default function SettingsPage() {
  const {
    records,
    profile,
    preferences,
    hydrated,
    updateProfile,
    updatePreferences,
  } = useTidepool();
  return (
    <SettingsWorkbench
      key={hydrated ? "hydrated" : "ssr"}
      recordCount={records.length}
      profile={profile}
      preferences={preferences}
      onSaveProfile={updateProfile}
      onUpdatePreferences={updatePreferences}
    />
  );
}
