import type { StoryProject } from "@/types";
import { generateId } from "@/lib/utils";

const STORAGE_KEY = "asvc.projects.v1";

function isBrowser() {
  return typeof window !== "undefined";
}

export function loadProjects(): StoryProject[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as StoryProject[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveProjects(projects: StoryProject[]): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  } catch {
    // storage full or unavailable — fail silently, UI can surface a toast
  }
}

export function upsertProject(project: StoryProject): StoryProject[] {
  const projects = loadProjects();
  const idx = projects.findIndex((p) => p.id === project.id);
  if (idx >= 0) {
    projects[idx] = project;
  } else {
    projects.unshift(project);
  }
  saveProjects(projects);
  return projects;
}

export function deleteProject(id: string): StoryProject[] {
  const projects = loadProjects().filter((p) => p.id !== id);
  saveProjects(projects);
  return projects;
}

export function duplicateProject(id: string): StoryProject[] {
  const projects = loadProjects();
  const source = projects.find((p) => p.id === id);
  if (!source) return projects;
  const copy: StoryProject = {
    ...source,
    id: generateId("proj"),
    name: `${source.name} (Copy)`,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    favorite: false,
  };
  const next = [copy, ...projects];
  saveProjects(next);
  return next;
}

export function getProject(id: string): StoryProject | undefined {
  return loadProjects().find((p) => p.id === id);
}

export function exportProjectToJson(project: StoryProject): void {
  if (!isBrowser()) return;
  const blob = new Blob([JSON.stringify(project, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${project.name.replace(/\s+/g, "-").toLowerCase()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function importProjectFromJson(file: File): Promise<StoryProject> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result as string) as StoryProject;
        parsed.id = generateId("proj");
        parsed.updatedAt = Date.now();
        resolve(parsed);
      } catch {
        reject(new Error("Invalid project file"));
      }
    };
    reader.onerror = () => reject(new Error("Could not read file"));
    reader.readAsText(file);
  });
}

export function createEmptyProject(name = "Untitled Story"): StoryProject {
  const now = Date.now();
  return {
    id: generateId("proj"),
    name,
    story: "",
    createdAt: now,
    updatedAt: now,
    favorite: false,
    templateId: null,
    voice: {
      voiceId: "khmer-female",
      emotion: "normal",
      speed: 1,
      pitch: 0,
      volume: 80,
    },
    scenes: [],
    subtitles: {
      enabled: true,
      languageMode: "dual",
      font: "Inter",
      fontSize: 28,
      color: "#FFFFFF",
      background: "#000000",
      animation: "fade",
    },
    music: {
      trackId: null,
      loop: true,
      fadeIn: true,
      fadeOut: true,
      volume: 50,
    },
    soundEffects: [],
    exportSettings: {
      videoFormat: "mp4",
      audioFormat: "mp3",
      resolution: "1080p",
      aspect: "landscape",
    },
    thumbnail: null,
  };
}
