"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  GripVertical,
  ImageIcon,
  Loader2,
  RefreshCw,
  Copy,
  Trash2,
  Wand2,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CardGlass } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { IMAGE_STYLES, TRANSITIONS } from "@/lib/constants";
import { aiDetectScenes, aiGenerateImage, aiGenerateImagePrompt } from "@/lib/mock-ai";
import { generateId } from "@/lib/utils";
import type { ImageOrientation, ImageStyle, Scene } from "@/types";

interface SceneGeneratorProps {
  story: string;
  scenes: Scene[];
  onChange: (scenes: Scene[]) => void;
}

export function SceneGenerator({ story, scenes, onChange }: SceneGeneratorProps) {
  const [detecting, setDetecting] = useState(false);
  const [style, setStyle] = useState<ImageStyle>("realistic");
  const [orientation, setOrientation] = useState<ImageOrientation>("landscape");
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  async function detectScenes() {
    if (!story.trim()) {
      toast.error("Write a story first.");
      return;
    }
    setDetecting(true);
    try {
      const detected = await aiDetectScenes(story, style, orientation);
      onChange(detected);
      toast.success(`${detected.length} scenes generated`);
    } finally {
      setDetecting(false);
    }
  }

  function updateScene(id: string, patch: Partial<Scene>) {
    onChange(scenes.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  }

  function deleteScene(id: string) {
    onChange(scenes.filter((s) => s.id !== id).map((s, i) => ({ ...s, index: i + 1 })));
  }

  function duplicateScene(id: string) {
    const source = scenes.find((s) => s.id === id);
    if (!source) return;
    const copy: Scene = { ...source, id: generateId("scene") };
    const idx = scenes.findIndex((s) => s.id === id);
    const next = [...scenes.slice(0, idx + 1), copy, ...scenes.slice(idx + 1)].map((s, i) => ({
      ...s,
      index: i + 1,
    }));
    onChange(next);
  }

  function reorder(from: number, to: number) {
    if (from === to) return;
    const next = [...scenes];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    onChange(next.map((s, i) => ({ ...s, index: i + 1 })));
  }

  return (
    <div className="space-y-5">
      <CardGlass className="flex flex-col gap-4 p-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="grid flex-1 gap-4 sm:grid-cols-2">
          <div>
            <Label className="mb-2 block">Default image style</Label>
            <Select value={style} onValueChange={(v) => setStyle(v as ImageStyle)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {IMAGE_STYLES.map((s) => (
                  <SelectItem key={s.id} value={s.id}>
                    {s.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="mb-2 block">Orientation</Label>
            <Select value={orientation} onValueChange={(v) => setOrientation(v as ImageOrientation)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="landscape">Landscape</SelectItem>
                <SelectItem value="portrait">Portrait</SelectItem>
                <SelectItem value="square">Square</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <Button onClick={detectScenes} disabled={detecting}>
          {detecting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
          Auto-split into scenes
        </Button>
      </CardGlass>

      {scenes.length === 0 ? (
        <CardGlass className="flex flex-col items-center gap-2 p-12 text-center text-sm text-muted">
          <ImageIcon className="h-6 w-6" />
          No scenes yet — generate scenes from your story to get started.
        </CardGlass>
      ) : (
        <div className="space-y-3">
          {scenes.map((scene, i) => (
            <div
              key={scene.id}
              draggable
              onDragStart={() => setDragIndex(i)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (dragIndex !== null) reorder(dragIndex, i);
                setDragIndex(null);
              }}
            >
              <SceneCard
                scene={scene}
                onUpdate={(patch) => updateScene(scene.id, patch)}
                onDelete={() => deleteScene(scene.id)}
                onDuplicate={() => duplicateScene(scene.id)}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SceneCard({
  scene,
  onUpdate,
  onDelete,
  onDuplicate,
}: {
  scene: Scene;
  onUpdate: (patch: Partial<Scene>) => void;
  onDelete: () => void;
  onDuplicate: () => void;
}) {
  const [regenerating, setRegenerating] = useState(false);
  const [generatingPrompt, setGeneratingPrompt] = useState(false);

  async function regenerateImage() {
    setRegenerating(true);
    try {
      const url = await aiGenerateImage(scene.imagePrompt, scene.style, scene.orientation);
      onUpdate({ imageUrl: url });
    } finally {
      setRegenerating(false);
    }
  }

  async function regeneratePrompt() {
    setGeneratingPrompt(true);
    try {
      const prompt = await aiGenerateImagePrompt(scene.narration, scene.style);
      onUpdate({ imagePrompt: prompt });
    } finally {
      setGeneratingPrompt(false);
    }
  }

  return (
    <CardGlass className="cursor-grab p-5 active:cursor-grabbing">
      <div className="flex items-start gap-4">
        <div className="flex flex-col items-center gap-2 pt-1 text-muted">
          <GripVertical className="h-4 w-4" />
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/5 font-mono text-xs">
            {scene.index}
          </span>
        </div>

        <div className="aspect-video w-40 shrink-0 overflow-hidden rounded-[14px] bg-white/5">
          {scene.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={scene.imageUrl} alt="" className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-muted">
              <ImageIcon className="h-5 w-5" />
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-3">
          <Textarea
            value={scene.narration}
            onChange={(e) => onUpdate({ narration: e.target.value })}
            className="min-h-[64px] text-sm"
          />

          <div className="flex items-center gap-2">
            <input
              value={scene.imagePrompt}
              onChange={(e) => onUpdate({ imagePrompt: e.target.value })}
              className="h-9 flex-1 rounded-[10px] border border-border bg-card px-3 text-xs text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/50"
              placeholder="Image prompt"
            />
            <Button variant="ghost" size="icon" onClick={regeneratePrompt} disabled={generatingPrompt} title="Regenerate prompt">
              {generatingPrompt ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Select value={scene.style} onValueChange={(v) => onUpdate({ style: v as ImageStyle })}>
              <SelectTrigger className="h-8 w-32 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {IMAGE_STYLES.map((s) => (
                  <SelectItem key={s.id} value={s.id}>
                    {s.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={scene.transition} onValueChange={(v) => onUpdate({ transition: v as Scene["transition"] })}>
              <SelectTrigger className="h-8 w-28 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {TRANSITIONS.map((t) => (
                  <SelectItem key={t.id} value={t.id}>
                    {t.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex items-center gap-1.5 rounded-[10px] border border-border bg-card px-2.5 py-1.5 text-xs text-muted">
              <Clock className="h-3.5 w-3.5" />
              <input
                type="number"
                min={1}
                value={scene.duration}
                onChange={(e) => onUpdate({ duration: Number(e.target.value) || 1 })}
                className="w-10 bg-transparent text-white focus-visible:outline-none"
              />
              s
            </div>
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-1.5">
          <Button variant="ghost" size="icon" onClick={regenerateImage} disabled={regenerating} title="Regenerate image">
            {regenerating ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
          </Button>
          <Button variant="ghost" size="icon" onClick={onDuplicate} title="Duplicate scene">
            <Copy className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={onDelete} title="Delete scene">
            <Trash2 className="h-4 w-4 text-red-400" />
          </Button>
        </div>
      </div>
    </CardGlass>
  );
}
