"use client";

import { useState } from "react";
import { Play, Loader2 } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EMOTIONS, VOICES } from "@/lib/constants";
import type { VoiceSettings } from "@/types";
import { aiTextToSpeech } from "@/lib/mock-ai";
import { toast } from "sonner";

interface VoicePanelProps {
  voice: VoiceSettings;
  story: string;
  onChange: (voice: VoiceSettings) => void;
}

const GROUPS = ["Khmer", "English", "Special"] as const;

export function VoicePanel({ voice, story, onChange }: VoicePanelProps) {
  const [previewing, setPreviewing] = useState(false);

  function update<K extends keyof VoiceSettings>(key: K, value: VoiceSettings[K]) {
    onChange({ ...voice, [key]: value });
  }

  async function preview() {
    if (!story.trim()) {
      toast.error("Write a story first so there's something to preview.");
      return;
    }
    setPreviewing(true);
    try {
      await aiTextToSpeech(story.slice(0, 200), voice);
      toast.success("Voice preview generated");
    } finally {
      setPreviewing(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label className="mb-2 block">Voice</Label>
          <Select value={voice.voiceId} onValueChange={(v) => update("voiceId", v as VoiceSettings["voiceId"])}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {GROUPS.map((group) => (
                <SelectGroup key={group}>
                  <SelectLabel>{group}</SelectLabel>
                  {VOICES.filter((v) => v.group === group).map((v) => (
                    <SelectItem key={v.id} value={v.id}>
                      {v.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label className="mb-2 block">Emotion</Label>
          <Select value={voice.emotion} onValueChange={(v) => update("emotion", v as VoiceSettings["emotion"])}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {EMOTIONS.map((e) => (
                <SelectItem key={e.id} value={e.id}>
                  {e.emoji} {e.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <SliderRow label="Speed" value={voice.speed} min={0.5} max={2} step={0.05} suffix="x" onChange={(v) => update("speed", v)} />
      <SliderRow label="Pitch" value={voice.pitch} min={-12} max={12} step={1} onChange={(v) => update("pitch", v)} />
      <SliderRow label="Volume" value={voice.volume} min={0} max={100} step={1} suffix="%" onChange={(v) => update("volume", v)} />

      <Button variant="secondary" onClick={preview} disabled={previewing}>
        {previewing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
        Preview voice
      </Button>
    </div>
  );
}

function SliderRow({
  label,
  value,
  min,
  max,
  step,
  suffix = "",
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  suffix?: string;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <Label>{label}</Label>
        <span className="font-mono text-xs text-white">
          {value}
          {suffix}
        </span>
      </div>
      <Slider min={min} max={max} step={step} value={[value]} onValueChange={([v]) => onChange(v)} />
    </div>
  );
}
