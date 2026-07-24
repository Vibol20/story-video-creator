import type {
  Emotion,
  ImageStyle,
  MusicTrack,
  SoundEffect,
  Template,
  TransitionType,
  VoiceId,
} from "@/types";

export const APP_NAME = "AI Story Video Creator";

export const VOICES: { id: VoiceId; label: string; group: "Khmer" | "English" | "Special" }[] = [
  { id: "khmer-female", label: "Khmer Female", group: "Khmer" },
  { id: "khmer-male", label: "Khmer Male", group: "Khmer" },
  { id: "english-female", label: "English Female", group: "English" },
  { id: "english-male", label: "English Male", group: "English" },
  { id: "child", label: "Child Voice", group: "Special" },
  { id: "old", label: "Old Voice", group: "Special" },
  { id: "anime", label: "Anime Voice", group: "Special" },
  { id: "narrator", label: "Narrator Voice", group: "Special" },
];

export const EMOTIONS: { id: Emotion; label: string; emoji: string }[] = [
  { id: "normal", label: "Normal", emoji: "😐" },
  { id: "happy", label: "Happy", emoji: "😄" },
  { id: "sad", label: "Sad", emoji: "😢" },
  { id: "horror", label: "Horror", emoji: "😱" },
  { id: "romantic", label: "Romantic", emoji: "🥰" },
  { id: "angry", label: "Angry", emoji: "😠" },
  { id: "funny", label: "Funny", emoji: "😂" },
  { id: "excited", label: "Excited", emoji: "🤩" },
];

export const IMAGE_STYLES: { id: ImageStyle; label: string }[] = [
  { id: "anime", label: "Anime" },
  { id: "realistic", label: "Realistic" },
  { id: "pixar", label: "Pixar" },
  { id: "3d", label: "3D" },
  { id: "fantasy", label: "Fantasy" },
  { id: "cyberpunk", label: "Cyberpunk" },
  { id: "watercolor", label: "Watercolor" },
  { id: "comic", label: "Comic" },
  { id: "khmer-traditional", label: "Khmer Traditional" },
];

export const TRANSITIONS: { id: TransitionType; label: string }[] = [
  { id: "fade", label: "Fade" },
  { id: "slide", label: "Slide" },
  { id: "zoom", label: "Zoom" },
  { id: "cut", label: "Cut" },
  { id: "wipe", label: "Wipe" },
];

export const TEMPLATES: Template[] = [
  { id: "tiktok-story", name: "TikTok Story", description: "Fast-paced vertical story built for the For You page.", aspect: "portrait", icon: "Music2", defaultEmotion: "excited", defaultStyle: "anime" },
  { id: "facebook-reel", name: "Facebook Reel", description: "Short vertical reel optimized for Facebook feeds.", aspect: "portrait", icon: "Layout", defaultEmotion: "happy", defaultStyle: "realistic" },
  { id: "youtube-shorts", name: "YouTube Shorts", description: "Punchy vertical short with a strong hook.", aspect: "portrait", icon: "Video", defaultEmotion: "excited", defaultStyle: "3d" },
  { id: "movie-trailer", name: "Movie Trailer", description: "Cinematic widescreen teaser with dramatic pacing.", aspect: "landscape", icon: "Clapperboard", defaultEmotion: "horror", defaultStyle: "cyberpunk" },
  { id: "horror-story", name: "Horror Story", description: "Dark, tense narration with unsettling visuals.", aspect: "landscape", icon: "Ghost", defaultEmotion: "horror", defaultStyle: "realistic" },
  { id: "kids-story", name: "Kids Story", description: "Bright, friendly storytelling for young audiences.", aspect: "square", icon: "Baby", defaultEmotion: "happy", defaultStyle: "pixar" },
  { id: "love-story", name: "Love Story", description: "Warm romantic pacing with soft visuals.", aspect: "landscape", icon: "Heart", defaultEmotion: "romantic", defaultStyle: "watercolor" },
  { id: "history-documentary", name: "History Documentary", description: "Measured narration for factual storytelling.", aspect: "landscape", icon: "Landmark", defaultEmotion: "normal", defaultStyle: "khmer-traditional" },
  { id: "podcast", name: "Podcast", description: "Audio-first layout with a simple animated waveform.", aspect: "landscape", icon: "Mic", defaultEmotion: "normal", defaultStyle: "realistic" },
  { id: "motivational", name: "Motivational Video", description: "Uplifting pacing built for a rousing finish.", aspect: "square", icon: "Flame", defaultEmotion: "excited", defaultStyle: "3d" },
];

export const MUSIC_TRACKS: MusicTrack[] = [
  { id: "fantasy-1", name: "Enchanted Forest", mood: "Fantasy", duration: "2:14" },
  { id: "adventure-1", name: "Distant Horizons", mood: "Adventure", duration: "1:58" },
  { id: "horror-1", name: "Creaking Halls", mood: "Horror", duration: "2:40" },
  { id: "romantic-1", name: "Soft Candlelight", mood: "Romantic", duration: "2:05" },
  { id: "sad-1", name: "Quiet Rain", mood: "Sad", duration: "2:30" },
  { id: "happy-1", name: "Morning Market", mood: "Happy", duration: "1:47" },
  { id: "epic-1", name: "Rising Empire", mood: "Epic", duration: "3:02" },
  { id: "mystery-1", name: "Hidden Corridor", mood: "Mystery", duration: "2:22" },
];

export const SOUND_EFFECTS: SoundEffect[] = [
  { id: "rain", name: "Rain", icon: "CloudRain" },
  { id: "thunder", name: "Thunder", icon: "Zap" },
  { id: "wind", name: "Wind", icon: "Wind" },
  { id: "forest", name: "Forest", icon: "Trees" },
  { id: "ocean", name: "Ocean", icon: "Waves" },
  { id: "bird", name: "Bird", icon: "Bird" },
  { id: "footsteps", name: "Footsteps", icon: "Footprints" },
  { id: "explosion", name: "Explosion", icon: "Flame" },
  { id: "monster", name: "Monster", icon: "Skull" },
  { id: "door", name: "Door", icon: "DoorOpen" },
  { id: "bell", name: "Bell", icon: "BellRing" },
];

export const FONT_OPTIONS = [
  "Inter",
  "Poppins",
  "Battambang",
  "Kantumruy Pro",
  "Roboto",
  "Montserrat",
];
