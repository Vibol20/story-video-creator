import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Estimate spoken duration (seconds) for a piece of narration text. */
export function estimateDuration(text: string, wordsPerMinute = 145): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  if (words === 0) return 0;
  return Math.round((words / wordsPerMinute) * 60);
}

export function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function charCount(text: string): number {
  return text.length;
}

export function formatDuration(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = Math.round(totalSeconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function generateId(prefix = "id"): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

/** Naive scene splitter: breaks a story into scenes by sentence groups. */
export function splitStoryIntoScenes(story: string, sentencesPerScene = 2): string[] {
  const clean = story.trim();
  if (!clean) return [];
  const sentences = clean
    .replace(/([.!?])\s+/g, "$1|")
    .split("|")
    .map((s) => s.trim())
    .filter(Boolean);

  const scenes: string[] = [];
  for (let i = 0; i < sentences.length; i += sentencesPerScene) {
    scenes.push(sentences.slice(i, i + sentencesPerScene).join(" "));
  }
  return scenes.length ? scenes : [clean];
}
