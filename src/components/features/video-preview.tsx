"use client";

import { useEffect, useRef, useState } from "react";
import {
  Play,
  Pause,
  Maximize,
  Volume,
  SkipBack,
  SkipForward,
  ImageIcon,
} from "lucide-react";
import { CardGlass } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { formatDuration } from "@/lib/utils";
import type { Scene } from "@/types";

interface VideoPreviewProps {
  scenes: Scene[];
}

const SPEEDS = [0.5, 1, 1.5, 2];

export function VideoPreview({ scenes }: VideoPreviewProps) {
  const totalDuration = scenes.reduce((s, sc) => s + sc.duration, 0) || 1;
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [volume, setVolume] = useState(80);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!playing) return;
    const interval = setInterval(() => {
      setTime((t) => {
        const next = t + 0.25 * speed;
        if (next >= totalDuration) {
          setPlaying(false);
          return totalDuration;
        }
        return next;
      });
    }, 250);
    return () => clearInterval(interval);
  }, [playing, speed, totalDuration]);

  let cursor = 0;
  const activeScene =
    scenes.find((s) => {
      const start = cursor;
      cursor += s.duration;
      return time >= start && time < cursor;
    }) ?? scenes[scenes.length - 1];

  function toggleFullscreen() {
    if (!containerRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      containerRef.current.requestFullscreen?.();
    }
  }

  return (
    <div className="space-y-4">
      <CardGlass className="overflow-hidden">
        <div ref={containerRef} className="relative flex aspect-video items-center justify-center bg-black/40">
          {activeScene?.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={activeScene.imageUrl} alt="" className="h-full w-full object-cover" />
          ) : (
            <div className="flex flex-col items-center gap-2 text-muted">
              <ImageIcon className="h-8 w-8" />
              <span className="text-sm">{scenes.length === 0 ? "Generate scenes to preview" : "No image yet"}</span>
            </div>
          )}

          {activeScene && (
            <div className="absolute bottom-4 left-1/2 max-w-[85%] -translate-x-1/2 rounded-md bg-black/70 px-3 py-1.5 text-center text-sm text-white">
              {activeScene.narration}
            </div>
          )}
        </div>

        <div className="space-y-3 border-t border-border p-4">
          <div className="flex items-center gap-3">
            <span className="w-10 text-right font-mono text-xs text-muted">{formatDuration(time)}</span>
            <Slider
              min={0}
              max={totalDuration}
              step={0.1}
              value={[time]}
              onValueChange={([v]) => setTime(v)}
              className="flex-1"
            />
            <span className="w-10 font-mono text-xs text-muted">{formatDuration(totalDuration)}</span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              <Button variant="ghost" size="icon" onClick={() => setTime((t) => Math.max(0, t - 5))}>
                <SkipBack className="h-4 w-4" />
              </Button>
              <Button size="icon" onClick={() => setPlaying((p) => !p)}>
                {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </Button>
              <Button variant="ghost" size="icon" onClick={() => setTime((t) => Math.min(totalDuration, t + 5))}>
                <SkipForward className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <Volume className="h-4 w-4 text-muted" />
              <Slider
                min={0}
                max={100}
                step={1}
                value={[volume]}
                onValueChange={([v]) => setVolume(v)}
                className="w-24"
              />
            </div>

            <div className="flex items-center gap-1">
              {SPEEDS.map((s) => (
                <button
                  key={s}
                  onClick={() => setSpeed(s)}
                  className={`rounded-[8px] px-2 py-1 text-xs transition-colors ${
                    speed === s ? "gradient-bg text-white" : "text-muted hover:bg-white/5"
                  }`}
                >
                  {s}x
                </button>
              ))}
              <Button variant="ghost" size="icon" onClick={toggleFullscreen}>
                <Maximize className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardGlass>

      {/* Thumbnail timeline */}
      {scenes.length > 0 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {scenes.map((s) => (
            <div
              key={s.id}
              className="relative h-16 w-28 shrink-0 overflow-hidden rounded-[10px] border border-border bg-white/5"
            >
              {s.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={s.imageUrl} alt="" className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <ImageIcon className="h-4 w-4 text-muted" />
                </div>
              )}
              <span className="absolute bottom-1 right-1 rounded bg-black/70 px-1 text-[10px]">
                {s.index}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
