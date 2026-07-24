"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  Copy,
  Download,
  Film,
  Heart,
  Plus,
  Search,
  Trash2,
  Upload,
  ArrowDownAZ,
  Clock,
} from "lucide-react";
import { Topbar } from "@/components/dashboard/topbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CardGlass } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  createEmptyProject,
  deleteProject,
  duplicateProject,
  exportProjectToJson,
  importProjectFromJson,
  loadProjects,
  upsertProject,
} from "@/lib/storage";
import type { StoryProject } from "@/types";
import { useRouter } from "next/navigation";

type SortMode = "recent" | "name";

export default function ProjectsPage() {
  const router = useRouter();
  const [projects, setProjects] = useState<StoryProject[]>([]);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortMode>("recent");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<StoryProject | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setProjects(loadProjects());
  }, []);

  const filtered = useMemo(() => {
    let list = projects.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));
    if (favoritesOnly) list = list.filter((p) => p.favorite);
    list = [...list].sort((a, b) =>
      sort === "recent" ? b.updatedAt - a.updatedAt : a.name.localeCompare(b.name)
    );
    return list;
  }, [projects, query, sort, favoritesOnly]);

  function createNew() {
    const project = createEmptyProject();
    upsertProject(project);
    router.push(`/dashboard/create?id=${project.id}`);
  }

  function toggleFavorite(p: StoryProject) {
    const next = upsertProject({ ...p, favorite: !p.favorite, updatedAt: Date.now() });
    setProjects(next);
  }

  function handleDuplicate(id: string) {
    setProjects(duplicateProject(id));
    toast.success("Project duplicated");
  }

  function confirmDelete() {
    if (!pendingDelete) return;
    setProjects(deleteProject(pendingDelete.id));
    toast.success("Project deleted");
    setPendingDelete(null);
  }

  async function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const project = await importProjectFromJson(file);
      const next = upsertProject(project);
      setProjects(next);
      toast.success("Project imported");
    } catch {
      toast.error("Could not import — invalid project file");
    } finally {
      e.target.value = "";
    }
  }

  return (
    <>
      <Topbar title="Projects" subtitle="Everything saved locally in your browser" />
      <div className="flex-1 space-y-6 p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-sm flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects..."
              className="pl-10"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant={favoritesOnly ? "default" : "secondary"}
              size="sm"
              onClick={() => setFavoritesOnly((v) => !v)}
            >
              <Heart className="h-3.5 w-3.5" /> Favorites
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setSort((s) => (s === "recent" ? "name" : "recent"))}
            >
              {sort === "recent" ? <Clock className="h-3.5 w-3.5" /> : <ArrowDownAZ className="h-3.5 w-3.5" />}
              {sort === "recent" ? "Recent" : "Name"}
            </Button>
            <Button variant="secondary" size="sm" onClick={() => fileInputRef.current?.click()}>
              <Upload className="h-3.5 w-3.5" /> Import
            </Button>
            <input ref={fileInputRef} type="file" accept="application/json" hidden onChange={handleImport} />
            <Button size="sm" onClick={createNew}>
              <Plus className="h-3.5 w-3.5" /> New project
            </Button>
          </div>
        </div>

        {filtered.length === 0 ? (
          <CardGlass className="flex flex-col items-center gap-3 p-16 text-center">
            <Film className="h-8 w-8 text-muted" />
            <p className="text-sm text-muted">
              {projects.length === 0 ? "No projects yet." : "No projects match your search."}
            </p>
            <Button size="sm" onClick={createNew}>
              Create your first video
            </Button>
          </CardGlass>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <CardGlass key={p.id} className="flex flex-col gap-4 p-5">
                <div className="flex items-start justify-between">
                  <Link href={`/dashboard/create?id=${p.id}`} className="min-w-0 flex-1">
                    <div className="flex h-10 w-10 items-center justify-center rounded-[12px] gradient-bg">
                      <Film className="h-4.5 w-4.5" />
                    </div>
                  </Link>
                  <button onClick={() => toggleFavorite(p)} aria-label="Toggle favorite">
                    <Heart
                      className={`h-4.5 w-4.5 transition-colors ${
                        p.favorite ? "fill-secondary text-secondary" : "text-muted hover:text-white"
                      }`}
                    />
                  </button>
                </div>

                <Link href={`/dashboard/create?id=${p.id}`} className="min-w-0">
                  <div className="truncate text-sm font-medium">{p.name}</div>
                  <div className="mt-1 flex items-center gap-2 text-xs text-muted">
                    <Badge variant="outline">{p.scenes.length} scenes</Badge>
                    <span>{new Date(p.updatedAt).toLocaleDateString()}</span>
                  </div>
                </Link>

                <div className="mt-auto flex items-center gap-1.5 border-t border-border pt-3">
                  <Button variant="ghost" size="icon" onClick={() => handleDuplicate(p.id)} title="Duplicate">
                    <Copy className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => exportProjectToJson(p)} title="Export JSON">
                    <Download className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setPendingDelete(p)}
                    title="Delete"
                    className="ml-auto"
                  >
                    <Trash2 className="h-4 w-4 text-red-400" />
                  </Button>
                </div>
              </CardGlass>
            ))}
          </div>
        )}
      </div>

      <Dialog open={!!pendingDelete} onOpenChange={(open) => !open && setPendingDelete(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete “{pendingDelete?.name}”?</DialogTitle>
            <DialogDescription>This can&apos;t be undone. The project will be permanently removed.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="secondary" onClick={() => setPendingDelete(null)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDelete}>
              Delete project
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
