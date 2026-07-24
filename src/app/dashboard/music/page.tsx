"use client";

import { useState } from "react";
import { Play, Pause, Music2 } from "lucide-react";
import { Topbar } from "@/components/dashboard/topbar";
import { CardGlass } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MUSIC_TRACKS } from "@/lib/constants";

export default function MusicPage() {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const moods = Array.from(new Set(MUSIC_TRACKS.map((t) => t.mood)));

  return (
    <>
      <Topbar title="Music" subtitle="Royalty-free tracks for every mood" />
      <div className="flex-1 space-y-6 p-6">
        <div className="flex flex-wrap gap-2">
          {moods.map((m) => (
            <Badge key={m} variant="outline">
              {m}
            </Badge>
          ))}
        </div>

        <div className="space-y-2.5">
          {MUSIC_TRACKS.map((track) => {
            const playing = playingId === track.id;
            return (
              <CardGlass key={track.id} className="flex items-center gap-4 p-4">
                <button
                  onClick={() => setPlayingId(playing ? null : track.id)}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full gradient-bg"
                >
                  {playing ? <Pause className="h-4.5 w-4.5" /> : <Play className="h-4.5 w-4.5" />}
                </button>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium">{track.name}</div>
                  <div className="text-xs text-muted">
                    {track.mood} · {track.duration}
                  </div>
                </div>
                {playing ? (
                  <div className="flex h-6 items-end gap-[2px]">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <span
                        key={i}
                        className="animate-waveform w-[3px] gradient-bg rounded-full"
                        style={{ height: "100%", animationDelay: `${i * 0.08}s` }}
                      />
                    ))}
                  </div>
                ) : (
                  <Music2 className="h-4 w-4 text-muted" />
                )}
              </CardGlass>
            );
          })}
        </div>
      </div>
    </>
  );
}
