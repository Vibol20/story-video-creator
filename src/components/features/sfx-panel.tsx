"use client";

import {
  CloudRain,
  Zap,
  Wind,
  Trees,
  Waves,
  Bird,
  Footprints,
  Flame,
  Skull,
  DoorOpen,
  BellRing,
} from "lucide-react";
import { CardGlass } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SOUND_EFFECTS } from "@/lib/constants";
import { generateId } from "@/lib/utils";
import type { Scene, SoundEffectInstance } from "@/types";

const ICONS: Record<string, typeof CloudRain> = {
  CloudRain,
  Zap,
  Wind,
  Trees,
  Waves,
  Bird,
  Footprints,
  Flame,
  Skull,
  DoorOpen,
  BellRing,
};

interface SfxPanelProps {
  scenes: Scene[];
  soundEffects: SoundEffectInstance[];
  onChange: (soundEffects: SoundEffectInstance[]) => void;
}

export function SfxPanel({ scenes, soundEffects, onChange }: SfxPanelProps) {
  function addEffect(effectId: string) {
    const targetScene = scenes[0];
    const instance: SoundEffectInstance = {
      id: generateId("sfx"),
      effectId,
      sceneId: targetScene?.id ?? "",
      atSeconds: 0,
      volume: 70,
    };
    onChange([...soundEffects, instance]);
  }

  function removeEffect(id: string) {
    onChange(soundEffects.filter((e) => e.id !== id));
  }

  return (
    <div className="space-y-6">
      <p className="text-xs text-muted">
        Add sound effects to your library — they automatically synchronize with narration timing.
      </p>

      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {SOUND_EFFECTS.map((fx) => {
          const Icon = ICONS[fx.icon] ?? CloudRain;
          return (
            <button
              key={fx.id}
              onClick={() => addEffect(fx.id)}
              className="group flex flex-col items-center gap-2 rounded-[16px] border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-secondary/40"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-white/5 transition-colors group-hover:gradient-bg">
                <Icon className="h-4.5 w-4.5" />
              </span>
              <span className="text-xs">{fx.name}</span>
            </button>
          );
        })}
      </div>

      <div>
        <h4 className="mb-3 text-sm font-medium">Scene sound effects</h4>
        {soundEffects.length === 0 ? (
          <CardGlass className="p-6 text-center text-sm text-muted">
            No sound effects added yet. Tap an effect above to place it into your timeline.
          </CardGlass>
        ) : (
          <div className="space-y-2">
            {soundEffects.map((inst) => {
              const fx = SOUND_EFFECTS.find((f) => f.id === inst.effectId);
              const scene = scenes.find((s) => s.id === inst.sceneId);
              const Icon = fx ? ICONS[fx.icon] ?? CloudRain : CloudRain;
              return (
                <div
                  key={inst.id}
                  className="flex items-center justify-between rounded-[14px] border border-border bg-card px-4 py-2.5"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-4 w-4 text-secondary" />
                    <span className="text-sm">{fx?.name ?? inst.effectId}</span>
                    {scene && <Badge variant="outline">Scene {scene.index}</Badge>}
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => removeEffect(inst.id)}>
                    Remove
                  </Button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
