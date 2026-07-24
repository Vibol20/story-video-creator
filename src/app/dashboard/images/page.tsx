"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Wand2, Loader2, ImageIcon, Download } from "lucide-react";
import { Topbar } from "@/components/dashboard/topbar";
import { CardGlass } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { IMAGE_STYLES } from "@/lib/constants";
import { aiGenerateImage } from "@/lib/mock-ai";
import type { ImageOrientation, ImageStyle } from "@/types";

export default function ImagesPage() {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState<ImageStyle>("anime");
  const [orientation, setOrientation] = useState<ImageOrientation>("landscape");
  const [count, setCount] = useState<1 | 4>(1);
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState<string[]>([]);

  async function generate() {
    if (!prompt.trim()) {
      toast.error("Describe what you'd like to generate.");
      return;
    }
    setLoading(true);
    try {
      const results = await Promise.all(
        Array.from({ length: count }, (_, i) => aiGenerateImage(`${prompt} ${i}`, style, orientation))
      );
      setImages(results);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Topbar title="AI Images" subtitle="Generate standalone artwork for scenes or thumbnails" />
      <div className="flex-1 space-y-6 p-6">
        <CardGlass className="space-y-4 p-5">
          <Textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="A lantern-lit village on the Mekong at dusk..."
            className="min-h-[100px]"
          />

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <Label className="mb-2 block">Style</Label>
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
            <div>
              <Label className="mb-2 block">Scenes</Label>
              <div className="flex gap-2">
                <Button
                  variant={count === 1 ? "default" : "secondary"}
                  size="sm"
                  onClick={() => setCount(1)}
                  className="flex-1"
                >
                  Single image
                </Button>
                <Button
                  variant={count === 4 ? "default" : "secondary"}
                  size="sm"
                  onClick={() => setCount(4)}
                  className="flex-1"
                >
                  4 variations
                </Button>
              </div>
            </div>
          </div>

          <Button onClick={generate} disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
            Generate
          </Button>
        </CardGlass>

        {images.length === 0 ? (
          <CardGlass className="flex flex-col items-center gap-2 p-16 text-center text-sm text-muted">
            <ImageIcon className="h-7 w-7" />
            Your generated images will appear here.
          </CardGlass>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {images.map((src, i) => (
              <div key={i} className="group relative overflow-hidden rounded-[16px] border border-border">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" className="aspect-square w-full object-cover" />
                <div className="absolute inset-0 flex items-end justify-end bg-black/0 p-2 opacity-0 transition-all group-hover:bg-black/30 group-hover:opacity-100">
                  <Button size="icon" variant="secondary">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
