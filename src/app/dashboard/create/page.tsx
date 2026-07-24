"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Check, Loader2, Save } from "lucide-react";
import { Topbar } from "@/components/dashboard/topbar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StoryEditor } from "@/components/features/story-editor";
import { VoicePanel } from "@/components/features/voice-panel";
import { SceneGenerator } from "@/components/features/scene-generator";
import { SubtitlePanel } from "@/components/features/subtitle-panel";
import { MusicPanel } from "@/components/features/music-panel";
import { SfxPanel } from "@/components/features/sfx-panel";
import { VideoPreview } from "@/components/features/video-preview";
import { ExportPanel } from "@/components/features/export-panel";
import { useKeyboardShortcuts } from "@/hooks/use-keyboard-shortcuts";
import { createEmptyProject, getProject, upsertProject } from "@/lib/storage";
import type { StoryProject } from "@/types";

function CreatePageInner() {
  const searchParams = useSearchParams();
  const projectId = searchParams.get("id");

  const [project, setProject] = useState<StoryProject>(() => {
    if (projectId) {
      const existing = getProject(projectId);
      if (existing) return existing;
    }
    return createEmptyProject();
  });
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved">("idle");
  const saveTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const persist = useCallback((next: StoryProject) => {
    setSaveState("saving");
    if (saveTimeout.current) clearTimeout(saveTimeout.current);
    saveTimeout.current = setTimeout(() => {
      upsertProject({ ...next, updatedAt: Date.now() });
      setSaveState("saved");
    }, 600);
  }, []);

  function update(patch: Partial<StoryProject>) {
    setProject((prev) => {
      const next = { ...prev, ...patch };
      persist(next);
      return next;
    });
  }

  function manualSave() {
    upsertProject({ ...project, updatedAt: Date.now() });
    setSaveState("saved");
    toast.success("Project saved");
  }

  useKeyboardShortcuts({
    onSave: manualSave,
    onGenerate: () => {
      const trigger = document.getElementById("generate-scenes-trigger");
      trigger?.click();
    },
  });

  useEffect(() => {
    return () => {
      if (saveTimeout.current) clearTimeout(saveTimeout.current);
    };
  }, []);

  return (
    <>
      <Topbar title="Create" subtitle="Build your AI narrated story video" />
      <div className="flex-1 space-y-6 p-6">
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <Input
            value={project.name}
            onChange={(e) => update({ name: e.target.value })}
            className="max-w-xs font-display text-base font-semibold"
          />
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-xs text-muted">
              {saveState === "saving" ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" /> Saving...
                </>
              ) : saveState === "saved" ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" /> Autosaved
                </>
              ) : (
                "Autosave enabled"
              )}
            </span>
            <Button variant="secondary" size="sm" onClick={manualSave}>
              <Save className="h-3.5 w-3.5" /> Save (Ctrl+S)
            </Button>
          </div>
        </div>

        <Tabs defaultValue="story" className="w-full">
          <div className="overflow-x-auto pb-1">
            <TabsList>
              <TabsTrigger value="story">Story</TabsTrigger>
              <TabsTrigger value="voice">Voice</TabsTrigger>
              <TabsTrigger value="scenes">Scenes</TabsTrigger>
              <TabsTrigger value="subtitles">Subtitles</TabsTrigger>
              <TabsTrigger value="music">Music</TabsTrigger>
              <TabsTrigger value="sfx">Sound FX</TabsTrigger>
              <TabsTrigger value="preview">Preview</TabsTrigger>
              <TabsTrigger value="export">Export</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="story">
            <StoryEditor story={project.story} onChange={(story) => update({ story })} />
          </TabsContent>

          <TabsContent value="voice">
            <VoicePanel voice={project.voice} story={project.story} onChange={(voice) => update({ voice })} />
          </TabsContent>

          <TabsContent value="scenes">
            <div id="generate-scenes-trigger" className="hidden" />
            <SceneGenerator
              story={project.story}
              scenes={project.scenes}
              onChange={(scenes) => update({ scenes })}
            />
          </TabsContent>

          <TabsContent value="subtitles">
            <SubtitlePanel subtitles={project.subtitles} onChange={(subtitles) => update({ subtitles })} />
          </TabsContent>

          <TabsContent value="music">
            <MusicPanel music={project.music} onChange={(music) => update({ music })} />
          </TabsContent>

          <TabsContent value="sfx">
            <SfxPanel
              scenes={project.scenes}
              soundEffects={project.soundEffects}
              onChange={(soundEffects) => update({ soundEffects })}
            />
          </TabsContent>

          <TabsContent value="preview">
            <VideoPreview scenes={project.scenes} />
          </TabsContent>

          <TabsContent value="export">
            <ExportPanel
              exportSettings={project.exportSettings}
              onChange={(exportSettings) => update({ exportSettings })}
              sceneCount={project.scenes.length}
            />
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}

export default function CreatePage() {
  return (
    <Suspense fallback={null}>
      <CreatePageInner />
    </Suspense>
  );
}
