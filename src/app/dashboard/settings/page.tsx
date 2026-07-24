"use client";

import { Bell, Globe, Keyboard, Monitor, Moon, Sun } from "lucide-react";
import { Topbar } from "@/components/dashboard/topbar";
import { CardGlass } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLocalStorage } from "@/hooks/use-local-storage";

interface SettingsState {
  language: "en" | "km";
  theme: "dark" | "light" | "system";
  notifications: boolean;
}

const SHORTCUTS = [
  { keys: ["Ctrl", "Enter"], action: "Generate video / scenes" },
  { keys: ["Ctrl", "S"], action: "Save project" },
  { keys: ["Ctrl", "D"], action: "Duplicate scene" },
  { keys: ["Delete"], action: "Delete selected scene" },
  { keys: ["Ctrl", "Z"], action: "Undo" },
  { keys: ["Ctrl", "Shift", "Z"], action: "Redo" },
];

export default function SettingsPage() {
  const [settings, setSettings] = useLocalStorage<SettingsState>("asvc.settings.v1", {
    language: "en",
    theme: "dark",
    notifications: true,
  });

  return (
    <>
      <Topbar title="Settings" subtitle="Preferences for language, theme and notifications" />
      <div className="flex-1 space-y-6 p-6">
        <CardGlass className="space-y-6 p-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Globe className="h-4.5 w-4.5 text-secondary" />
              <div>
                <div className="text-sm font-medium">Language</div>
                <div className="text-xs text-muted">Interface language</div>
              </div>
            </div>
            <Select
              value={settings.language}
              onValueChange={(v) => setSettings((s) => ({ ...s, language: v as SettingsState["language"] }))}
            >
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="km">ខ្មែរ (Khmer)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-border pt-6">
            <div className="flex items-center gap-3">
              <Moon className="h-4.5 w-4.5 text-secondary" />
              <div>
                <div className="text-sm font-medium">Theme</div>
                <div className="text-xs text-muted">Dark mode is recommended for video editing</div>
              </div>
            </div>
            <div className="flex gap-2">
              {(
                [
                  { id: "dark" as const, icon: Moon },
                  { id: "light" as const, icon: Sun },
                  { id: "system" as const, icon: Monitor },
                ]
              ).map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setSettings((s) => ({ ...s, theme: opt.id }))}
                  className={`flex h-9 w-9 items-center justify-center rounded-[10px] border transition-colors ${
                    settings.theme === opt.id
                      ? "gradient-bg border-transparent text-white"
                      : "border-border text-muted hover:text-white"
                  }`}
                  aria-label={opt.id}
                >
                  <opt.icon className="h-4 w-4" />
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-border pt-6">
            <div className="flex items-center gap-3">
              <Bell className="h-4.5 w-4.5 text-secondary" />
              <div>
                <div className="text-sm font-medium">Notifications</div>
                <div className="text-xs text-muted">Get notified when an export finishes</div>
              </div>
            </div>
            <Switch
              checked={settings.notifications}
              onCheckedChange={(v) => setSettings((s) => ({ ...s, notifications: v }))}
            />
          </div>
        </CardGlass>

        <CardGlass className="p-6">
          <div className="mb-4 flex items-center gap-3">
            <Keyboard className="h-4.5 w-4.5 text-secondary" />
            <h3 className="font-display text-sm font-semibold">Keyboard shortcuts</h3>
          </div>
          <div className="space-y-2.5">
            {SHORTCUTS.map((s) => (
              <div key={s.action} className="flex items-center justify-between text-sm">
                <span className="text-white/90">{s.action}</span>
                <div className="flex gap-1">
                  {s.keys.map((k) => (
                    <kbd
                      key={k}
                      className="rounded-[8px] border border-border bg-white/5 px-2 py-1 font-mono text-[11px] text-muted"
                    >
                      {k}
                    </kbd>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardGlass>
      </div>
    </>
  );
}
