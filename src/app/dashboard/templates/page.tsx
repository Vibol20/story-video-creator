"use client";

import {
  Music2,
  Layout,
  Video,
  Clapperboard,
  Ghost,
  Baby,
  Heart,
  Landmark,
  Mic,
  Flame,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Topbar } from "@/components/dashboard/topbar";
import { CardGlass } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TEMPLATES } from "@/lib/constants";
import { createEmptyProject, upsertProject } from "@/lib/storage";
import type { Template } from "@/types";

const ICONS: Record<string, typeof Music2> = {
  Music2,
  Layout,
  Video,
  Clapperboard,
  Ghost,
  Baby,
  Heart,
  Landmark,
  Mic,
  Flame,
};

export default function TemplatesPage() {
  const router = useRouter();

  function applyTemplate(template: Template) {
    const project = createEmptyProject(template.name);
    project.templateId = template.id;
    project.voice.emotion = template.defaultEmotion;
    project.exportSettings.aspect = template.aspect === "landscape" ? "landscape" : template.aspect;
    upsertProject(project);
    toast.success(`Started a new ${template.name} project`);
    router.push(`/dashboard/create?id=${project.id}`);
  }

  return (
    <>
      <Topbar title="Templates" subtitle="Pre-tuned pacing, aspect ratio and style for popular formats" />
      <div className="flex-1 p-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TEMPLATES.map((t) => {
            const Icon = ICONS[t.icon] ?? Layout;
            return (
              <CardGlass
                key={t.id}
                className="group flex flex-col gap-4 p-5 transition-all hover:-translate-y-1 hover:border-secondary/40"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-[14px] gradient-bg transition-transform group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </span>
                  <Badge variant="outline" className="capitalize">
                    {t.aspect}
                  </Badge>
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold">{t.name}</h3>
                  <p className="mt-1.5 text-sm text-muted">{t.description}</p>
                </div>
                <Button size="sm" className="mt-auto" onClick={() => applyTemplate(t)}>
                  Use this template
                </Button>
              </CardGlass>
            );
          })}
        </div>
      </div>
    </>
  );
}
