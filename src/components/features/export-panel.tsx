"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Download, Loader2, CheckCircle2 } from "lucide-react";
import { CardGlass } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import type { ExportSettings } from "@/types";

interface ExportPanelProps {
  exportSettings: ExportSettings;
  onChange: (settings: ExportSettings) => void;
  sceneCount: number;
}

const VIDEO_FORMATS: ExportSettings["videoFormat"][] = ["mp4", "mov", "gif"];
const AUDIO_FORMATS: ExportSettings["audioFormat"][] = ["mp3", "wav"];
const RESOLUTIONS: { id: ExportSettings["resolution"]; label: string; premium?: boolean }[] = [
  { id: "1080p", label: "1080p" },
  { id: "2k", label: "2K" },
  { id: "4k", label: "4K", premium: true },
];
const ASPECTS: { id: ExportSettings["aspect"]; label: string }[] = [
  { id: "landscape", label: "Landscape" },
  { id: "portrait", label: "Portrait" },
  { id: "square", label: "Square" },
];

export function ExportPanel({ exportSettings, onChange, sceneCount }: ExportPanelProps) {
  const [exporting, setExporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  function update<K extends keyof ExportSettings>(key: K, value: ExportSettings[K]) {
    onChange({ ...exportSettings, [key]: value });
  }

  async function startExport() {
    if (sceneCount === 0) {
      toast.error("Add at least one scene before exporting.");
      return;
    }
    setExporting(true);
    setDone(false);
    setProgress(0);
    for (let p = 0; p <= 100; p += Math.round(8 + Math.random() * 10)) {
      await new Promise((r) => setTimeout(r, 180));
      setProgress(Math.min(p, 100));
    }
    setProgress(100);
    setExporting(false);
    setDone(true);
    toast.success("Video export ready");
  }

  return (
    <div className="space-y-6">
      <div>
        <Label className="mb-2 block">Video format</Label>
        <div className="flex gap-2">
          {VIDEO_FORMATS.map((f) => (
            <ChipButton key={f} active={exportSettings.videoFormat === f} onClick={() => update("videoFormat", f)}>
              {f.toUpperCase()}
            </ChipButton>
          ))}
        </div>
      </div>

      <div>
        <Label className="mb-2 block">Audio-only format</Label>
        <div className="flex gap-2">
          {AUDIO_FORMATS.map((f) => (
            <ChipButton key={f} active={exportSettings.audioFormat === f} onClick={() => update("audioFormat", f)}>
              {f.toUpperCase()}
            </ChipButton>
          ))}
        </div>
      </div>

      <div>
        <Label className="mb-2 block">Resolution</Label>
        <div className="flex gap-2">
          {RESOLUTIONS.map((r) => (
            <ChipButton key={r.id} active={exportSettings.resolution === r.id} onClick={() => update("resolution", r.id)}>
              {r.label}
              {r.premium && <span className="ml-1 text-[10px] text-secondary">PRO</span>}
            </ChipButton>
          ))}
        </div>
      </div>

      <div>
        <Label className="mb-2 block">Aspect ratio</Label>
        <div className="flex gap-2">
          {ASPECTS.map((a) => (
            <ChipButton key={a.id} active={exportSettings.aspect === a.id} onClick={() => update("aspect", a.id)}>
              {a.label}
            </ChipButton>
          ))}
        </div>
      </div>

      <CardGlass className="p-5">
        {exporting ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" /> Rendering video...
              </span>
              <span className="font-mono text-xs">{progress}%</span>
            </div>
            <Progress value={progress} />
          </div>
        ) : done ? (
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm text-emerald-400">
              <CheckCircle2 className="h-4 w-4" /> Export complete
            </span>
            <Button size="sm">
              <Download className="h-3.5 w-3.5" /> Download {exportSettings.videoFormat.toUpperCase()}
            </Button>
          </div>
        ) : (
          <Button onClick={startExport} className="w-full">
            <Download className="h-4 w-4" /> Export video
          </Button>
        )}
      </CardGlass>
    </div>
  );
}

function ChipButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-[12px] border px-3.5 py-2 text-xs font-medium transition-all",
        active ? "gradient-bg border-transparent text-white" : "border-border bg-card text-muted hover:text-white"
      )}
    >
      {children}
    </button>
  );
}
