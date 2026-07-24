"use client";

import { useState } from "react";
import { Play, Loader2, Mic } from "lucide-react";
import { Topbar } from "@/components/dashboard/topbar";
import { CardGlass } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EMOTIONS, VOICES } from "@/lib/constants";
import { aiTextToSpeech } from "@/lib/mock-ai";
import type { Emotion, VoiceId } from "@/types";

const SAMPLE_TEXT =
  "In a small village near the Mekong, a young storyteller discovered a voice that could carry any tale.";

export default function VoicesPage() {
  const [playingId, setPlayingId] = useState<VoiceId | null>(null);
  const [emotion, setEmotion] = useState<Emotion>("normal");

  async function preview(voiceId: VoiceId) {
    setPlayingId(voiceId);
    try {
      await aiTextToSpeech(SAMPLE_TEXT, { voiceId, emotion, speed: 1, pitch: 0, volume: 80 });
    } finally {
      setPlayingId(null);
    }
  }

  return (
    <>
      <Topbar title="Voices" subtitle="Browse and preview every available AI voice" />
      <div className="flex-1 space-y-6 p-6">
        <CardGlass className="flex flex-wrap items-center gap-2 p-4">
          <span className="mr-2 text-xs text-muted">Preview emotion:</span>
          {EMOTIONS.map((e) => (
            <button
              key={e.id}
              onClick={() => setEmotion(e.id)}
              className={`rounded-full px-3 py-1.5 text-xs transition-colors ${
                emotion === e.id ? "gradient-bg text-white" : "bg-white/5 text-muted hover:text-white"
              }`}
            >
              {e.emoji} {e.label}
            </button>
          ))}
        </CardGlass>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {VOICES.map((voice) => {
            const playing = playingId === voice.id;
            return (
              <CardGlass key={voice.id} className="flex items-center gap-4 p-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] gradient-bg">
                  <Mic className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium">{voice.label}</div>
                  <Badge variant="outline" className="mt-1">
                    {voice.group}
                  </Badge>
                </div>
                <Button variant="secondary" size="icon" onClick={() => preview(voice.id)} disabled={playing}>
                  {playing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
                </Button>
              </CardGlass>
            );
          })}
        </div>
      </div>
    </>
  );
}
