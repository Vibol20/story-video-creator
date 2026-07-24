/**
 * Mock AI integration points.
 *
 * Every function below simulates a real AI call (text generation, TTS,
 * image generation) with a network-like delay and a plausible fake result.
 * Swap the body of each function for a real API call (OpenAI, ElevenLabs,
 * Stable Diffusion, etc.) — the signatures are designed to be drop-in
 * replaceable.
 */

import { splitStoryIntoScenes } from "@/lib/utils";
import type { ImageOrientation, ImageStyle, Scene, VoiceSettings } from "@/types";

function delay<T>(value: T, ms = 900): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

/** AI Story Rewrite */
export async function aiRewriteStory(story: string): Promise<string> {
  await delay(null, 1100);
  if (!story.trim()) return story;
  return `${story.trim()} (rewritten with sharper pacing and vivid detail)`;
}

/** AI Story Continue */
export async function aiContinueStory(story: string): Promise<string> {
  await delay(null, 1000);
  return `${story.trim()}\n\nJust then, an unexpected turn changed everything, pulling every character toward the story's final chapter.`;
}

/** AI Story Summary */
export async function aiSummarizeStory(story: string): Promise<string> {
  await delay(null, 800);
  const words = story.trim().split(/\s+/).filter(Boolean);
  const summary = words.slice(0, Math.min(24, words.length)).join(" ");
  return summary ? `${summary}...` : "Your story summary will appear here.";
}

/** Grammar Fix */
export async function aiFixGrammar(story: string): Promise<string> {
  await delay(null, 700);
  return story.replace(/\s+/g, " ").trim();
}

/** Translate (Khmer <-> English placeholder) */
export async function aiTranslate(
  story: string,
  target: "km" | "en"
): Promise<string> {
  await delay(null, 900);
  return target === "km"
    ? `[ខ្មែរ] ${story}`
    : `[EN] ${story}`;
}

/** Image Prompt Generator — turns narration into a descriptive image prompt */
export async function aiGenerateImagePrompt(narration: string, style: ImageStyle): Promise<string> {
  await delay(null, 600);
  return `${narration.slice(0, 120)}, ${style.replace("-", " ")} style, cinematic lighting, highly detailed`;
}

/** Scene Detection — splits a story into structured scenes */
export async function aiDetectScenes(
  story: string,
  style: ImageStyle,
  orientation: ImageOrientation
): Promise<Scene[]> {
  await delay(null, 1200);
  const chunks = splitStoryIntoScenes(story);
  return chunks.map((narration, i) => ({
    id: `scene_${Date.now()}_${i}`,
    index: i + 1,
    narration,
    imagePrompt: `${narration.slice(0, 100)}, ${style.replace("-", " ")} style`,
    imageUrl: null,
    style,
    orientation,
    duration: Math.max(3, Math.round((narration.split(/\s+/).length / 145) * 60) + 2),
    transition: "fade",
  }));
}

/** Text to Speech — returns a fake audio URL and duration */
export async function aiTextToSpeech(
  text: string,
  voice: VoiceSettings
): Promise<{ audioUrl: string; durationSeconds: number }> {
  await delay(null, 1300);
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const durationSeconds = Math.max(1, (words / 145) * 60 / voice.speed);
  return {
    audioUrl: "data:audio/mp3;base64,MOCK_AUDIO",
    durationSeconds,
  };
}

/** AI Image Generation — returns a deterministic placeholder image */
export async function aiGenerateImage(
  prompt: string,
  style: ImageStyle,
  orientation: ImageOrientation
): Promise<string> {
  await delay(null, 1500);
  const seed = encodeURIComponent(prompt.slice(0, 40) + style);
  const dims =
    orientation === "portrait" ? "480x854" : orientation === "square" ? "640x640" : "854x480";
  return `https://picsum.photos/seed/${seed}/${dims.replace("x", "/")}`;
}

/** Auto Thumbnail */
export async function aiGenerateThumbnail(story: string, style: ImageStyle): Promise<string> {
  await delay(null, 1000);
  const seed = encodeURIComponent(story.slice(0, 30) + style + "thumb");
  return `https://picsum.photos/seed/${seed}/640/360`;
}

/** Title Generator */
export async function aiGenerateTitles(story: string): Promise<string[]> {
  await delay(null, 800);
  const firstWords = story.trim().split(/\s+/).slice(0, 4).join(" ") || "Untitled Story";
  return [
    `The ${firstWords}: A Story You Won't Forget`,
    `${firstWords}... What Happened Next Will Surprise You`,
    `Inside ${firstWords}: A Short Story`,
  ];
}

/** Hashtag Generator */
export async function aiGenerateHashtags(story: string): Promise<string[]> {
  await delay(null, 600);
  const base = ["#AIStory", "#StoryTime", "#ShortStory", "#Narration"];
  const words = story
    .toLowerCase()
    .replace(/[^a-z\s]/g, "")
    .split(/\s+/)
    .filter((w) => w.length > 4)
    .slice(0, 3)
    .map((w) => `#${w}`);
  return [...base, ...words];
}

/** SEO Description */
export async function aiGenerateSeoDescription(story: string): Promise<string> {
  await delay(null, 700);
  const words = story.trim().split(/\s+/).slice(0, 28).join(" ");
  return words
    ? `${words}... Watch this AI-narrated story video, complete with cinematic visuals and immersive sound.`
    : "An AI-narrated story video with cinematic visuals and immersive sound.";
}
