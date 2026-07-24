"use client";

import { useState } from "react";
import { Pause, Play, Music2 } from "lucide-react";
import { CardGlass } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import { MUSIC_TRACKS } from "@/lib/constants";
import type { MusicSelection } from "@/types";

interface MusicPanelProps {
  music: MusicSelection;
  onChange: (music: MusicSelection) => void;
}

export function MusicPanel({ music, onChange }: MusicPanelProps) {
  const [playingId, setPlayingId] = useState<string | null>(null);

  function update<K extends keyof MusicSelection>(key: K, value: MusicSelection[K]) {
    onChange({ ...music, [key]: value });
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2">
        {MUSIC_TRACKS.map((track) => {
          const selected = music.trackId === track.id;
          const playing = playingId === track.id;
          return (
            <CardGlass
              key={track.id}
              className={cn(
                "flex cursor-pointer items-center gap-3 p-4 transition-all hover:border-secondary/40",
                selected && "border-secondary/60 ring-1 ring-secondary/30"
              )}
              onClick={() => update("trackId", track.id)}
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setPlayingId(playing ? null : track.id);
                }}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full gradient-bg"
              >
                {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-medium">{track.name}</div>
                <div className="text-xs text-muted">
                  {track.mood} · {track.duration}
                </div>
              </div>
              {playing && (
                <div className="flex h-6 items-end gap-[2px]">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <span
                      key={i}
                      className="animate-waveform w-[3px] gradient-bg rounded-full"
                      style={{ height: "100%", animationDelay: `${i * 0.1}s` }}
                    />
                  ))}
                </div>
              )}
            </CardGlass>
          );
        })}
      </div>

      {!music.trackId && (
        <div className="flex items-center gap-2 text-xs text-muted">
          <Music2 className="h-3.5 w-3.5" /> Pick a track to enable playback options below.
        </div>
      )}

      <div className={music.trackId ? "space-y-5" : "space-y-5 opacity-40 pointer-events-none"}>
        <div className="flex flex-wrap gap-6">
          <ToggleRow label="Loop music" checked={music.loop} onCheckedChange={(v) => update("loop", v)} />
          <ToggleRow label="Fade in" checked={music.fadeIn} onCheckedChange={(v) => update("fadeIn", v)} />
          <ToggleRow label="Fade out" checked={music.fadeOut} onCheckedChange={(v) => update("fadeOut", v)} />
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <Label>Volume</Label>
            <span className="font-mono text-xs">{music.volume}%</span>
          </div>
          <Slider min={0} max={100} step={1} value={[music.volume]} onValueChange={([v]) => update("volume", v)} />
        </div>
      </div>
    </div>
  );
}

function ToggleRow({
  label,
  checked,
  onCheckedChange,
}: {
  label: string;
  checked: boolean;
  onCheckedChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <Switch checked={checked} onCheckedChange={onCheckedChange} />
      <span className="text-sm text-white/90">{label}</span>
    </div>
  );
}
