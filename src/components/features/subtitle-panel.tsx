"use client";

import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { CardGlass } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FONT_OPTIONS } from "@/lib/constants";
import { Download } from "lucide-react";
import type { SubtitleSettings } from "@/types";

interface SubtitlePanelProps {
  subtitles: SubtitleSettings;
  onChange: (subtitles: SubtitleSettings) => void;
}

const COLORS = ["#FFFFFF", "#FACC15", "#F97316", "#22D3EE", "#A78BFA"];

export function SubtitlePanel({ subtitles, onChange }: SubtitlePanelProps) {
  function update<K extends keyof SubtitleSettings>(key: K, value: SubtitleSettings[K]) {
    onChange({ ...subtitles, [key]: value });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between rounded-[16px] border border-border bg-card p-4">
        <div>
          <div className="text-sm font-medium">Auto subtitles</div>
          <div className="text-xs text-muted">Generate captions synced to narration</div>
        </div>
        <Switch checked={subtitles.enabled} onCheckedChange={(v) => update("enabled", v)} />
      </div>

      <div className={subtitles.enabled ? "space-y-6" : "space-y-6 opacity-40 pointer-events-none"}>
        <div>
          <Label className="mb-2 block">Language</Label>
          <div className="flex gap-2">
            {(["khmer", "english", "dual"] as const).map((mode) => (
              <Button
                key={mode}
                size="sm"
                variant={subtitles.languageMode === mode ? "default" : "secondary"}
                onClick={() => update("languageMode", mode)}
              >
                {mode === "khmer" ? "Khmer" : mode === "english" ? "English" : "Dual language"}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label className="mb-2 block">Font</Label>
            <Select value={subtitles.font} onValueChange={(v) => update("font", v)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {FONT_OPTIONS.map((f) => (
                  <SelectItem key={f} value={f}>
                    {f}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="mb-2 block">Animation</Label>
            <Select value={subtitles.animation} onValueChange={(v) => update("animation", v as SubtitleSettings["animation"])}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">None</SelectItem>
                <SelectItem value="pop">Pop</SelectItem>
                <SelectItem value="fade">Fade</SelectItem>
                <SelectItem value="karaoke">Karaoke</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <Label>Font size</Label>
            <span className="font-mono text-xs">{subtitles.fontSize}px</span>
          </div>
          <Slider min={16} max={48} step={1} value={[subtitles.fontSize]} onValueChange={([v]) => update("fontSize", v)} />
        </div>

        <div>
          <Label className="mb-2 block">Text color</Label>
          <div className="flex gap-2">
            {COLORS.map((c) => (
              <button
                key={c}
                onClick={() => update("color", c)}
                className={`h-8 w-8 rounded-full border-2 transition-transform hover:scale-110 ${
                  subtitles.color === c ? "border-secondary" : "border-transparent"
                }`}
                style={{ backgroundColor: c }}
                aria-label={c}
              />
            ))}
          </div>
        </div>

        {/* Live preview */}
        <CardGlass className="flex h-40 items-end justify-center overflow-hidden p-4">
          <span
            className="rounded-md px-3 py-1.5 text-center"
            style={{
              fontFamily: subtitles.font,
              fontSize: subtitles.fontSize * 0.55,
              color: subtitles.color,
              backgroundColor: subtitles.background + "cc",
            }}
          >
            {subtitles.languageMode === "dual"
              ? "នៅភូមិមួយ... In a small village..."
              : subtitles.languageMode === "khmer"
              ? "នៅភូមិមួយនាំច្រកទន្លេមេគង្គ..."
              : "In a small village near the Mekong..."}
          </span>
        </CardGlass>

        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" size="sm">
            <Download className="h-3.5 w-3.5" /> Export .SRT
          </Button>
          <Button variant="secondary" size="sm">
            <Download className="h-3.5 w-3.5" /> Export .VTT
          </Button>
          <Button variant="secondary" size="sm">
            <Download className="h-3.5 w-3.5" /> Export .TXT
          </Button>
        </div>
      </div>
    </div>
  );
}
