"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Clapperboard, Clock, Film, Sparkles, TrendingUp } from "lucide-react";
import { Topbar } from "@/components/dashboard/topbar";
import { Button } from "@/components/ui/button";
import { CardGlass } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { loadProjects } from "@/lib/storage";
import type { StoryProject } from "@/types";
import { formatDuration } from "@/lib/utils";

const STATS = [
  { label: "Videos created", icon: Film, key: "count" as const },
  { label: "Total narration time", icon: Clock, key: "duration" as const },
  { label: "AI generations used", icon: Sparkles, key: "generations" as const },
];

export default function DashboardHome() {
  const [projects, setProjects] = useState<StoryProject[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setProjects(loadProjects());
    setLoading(false);
  }, []);

  const totalDuration = projects.reduce(
    (sum, p) => sum + p.scenes.reduce((s, sc) => s + sc.duration, 0),
    0
  );

  return (
    <>
      <Topbar title="Home" subtitle="Welcome back — here's what's happening with your videos" />
      <div className="flex-1 space-y-8 p-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="gradient-border relative overflow-hidden rounded-[24px] p-8"
        >
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/20 blur-[90px]" />
          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold">Ready to tell a new story?</h2>
              <p className="mt-2 max-w-md text-sm text-muted">
                Paste your story, pick a voice, and let AI handle scenes, subtitles and sound.
              </p>
            </div>
            <Link href="/dashboard/create">
              <Button size="lg">
                <Clapperboard className="h-4 w-4" />
                Create new video
              </Button>
            </Link>
          </div>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-3">
          {STATS.map((s) => (
            <CardGlass key={s.label} className="p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-white/5">
                  <s.icon className="h-4.5 w-4.5 text-secondary" />
                </span>
                <div>
                  <div className="font-display text-xl font-bold">
                    {loading
                      ? "—"
                      : s.key === "count"
                      ? projects.length
                      : s.key === "duration"
                      ? formatDuration(totalDuration)
                      : projects.reduce((n, p) => n + p.scenes.length, 0)}
                  </div>
                  <div className="text-xs text-muted">{s.label}</div>
                </div>
              </div>
            </CardGlass>
          ))}
        </div>

        <div>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-base font-semibold">Recent projects</h3>
            <Link href="/dashboard/projects" className="text-xs text-secondary hover:underline">
              View all
            </Link>
          </div>

          {loading ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-40" />
              ))}
            </div>
          ) : projects.length === 0 ? (
            <CardGlass className="flex flex-col items-center justify-center gap-3 p-12 text-center">
              <TrendingUp className="h-8 w-8 text-muted" />
              <p className="text-sm text-muted">No projects yet — your next story starts here.</p>
              <Link href="/dashboard/create">
                <Button size="sm">Create your first video</Button>
              </Link>
            </CardGlass>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {projects.slice(0, 6).map((p) => (
                <Link key={p.id} href={`/dashboard/create?id=${p.id}`}>
                  <CardGlass className="group h-40 overflow-hidden p-5 transition-all hover:-translate-y-1 hover:border-secondary/40">
                    <div className="flex h-full flex-col justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-[12px] gradient-bg">
                        <Film className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <div className="truncate text-sm font-medium">{p.name}</div>
                        <div className="mt-1 text-xs text-muted">{p.scenes.length} scenes</div>
                      </div>
                    </div>
                  </CardGlass>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
