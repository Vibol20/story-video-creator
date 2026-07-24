// Core domain types for AI Story Video Creator

export type VoiceId =
  | "khmer-female"
  | "khmer-male"
  | "english-female"
  | "english-male"
  | "child"
  | "old"
  | "anime"
  | "narrator";

export type Emotion =
  | "normal"
  | "happy"
  | "sad"
  | "horror"
  | "romantic"
  | "angry"
  | "funny"
  | "excited";

export type ImageStyle =
  | "anime"
  | "realistic"
  | "pixar"
  | "3d"
  | "fantasy"
  | "cyberpunk"
  | "watercolor"
  | "comic"
  | "khmer-traditional";

export type ImageOrientation = "landscape" | "portrait" | "square";

export type SubtitleLanguageMode = "khmer" | "english" | "dual";

export type TransitionType = "fade" | "slide" | "zoom" | "cut" | "wipe";

export type ExportVideoFormat = "mp4" | "mov" | "gif";
export type ExportAudioFormat = "mp3" | "wav";
export type ExportResolution = "1080p" | "2k" | "4k";
export type ExportAspect = "landscape" | "portrait" | "square";

export interface VoiceSettings {
  voiceId: VoiceId;
  emotion: Emotion;
  speed: number; // 0.5 - 2.0
  pitch: number; // -12 - 12
  volume: number; // 0 - 100
}

export interface Scene {
  id: string;
  index: number;
  narration: string;
  imagePrompt: string;
  imageUrl: string | null;
  style: ImageStyle;
  orientation: ImageOrientation;
  duration: number; // seconds
  transition: TransitionType;
}

export interface SubtitleSettings {
  enabled: boolean;
  languageMode: SubtitleLanguageMode;
  font: string;
  fontSize: number;
  color: string;
  background: string;
  animation: "none" | "pop" | "fade" | "karaoke";
}

export interface MusicSelection {
  trackId: string | null;
  loop: boolean;
  fadeIn: boolean;
  fadeOut: boolean;
  volume: number;
}

export interface SoundEffectInstance {
  id: string;
  effectId: string;
  sceneId: string;
  atSeconds: number;
  volume: number;
}

export interface ExportSettings {
  videoFormat: ExportVideoFormat;
  audioFormat: ExportAudioFormat;
  resolution: ExportResolution;
  aspect: ExportAspect;
}

export interface StoryProject {
  id: string;
  name: string;
  story: string;
  createdAt: number;
  updatedAt: number;
  favorite: boolean;
  templateId: string | null;
  voice: VoiceSettings;
  scenes: Scene[];
  subtitles: SubtitleSettings;
  music: MusicSelection;
  soundEffects: SoundEffectInstance[];
  exportSettings: ExportSettings;
  thumbnail: string | null;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  aspect: ImageOrientation;
  icon: string;
  defaultEmotion: Emotion;
  defaultStyle: ImageStyle;
}

export interface MusicTrack {
  id: string;
  name: string;
  mood: string;
  duration: string;
}

export interface SoundEffect {
  id: string;
  name: string;
  icon: string;
}
