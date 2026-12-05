export type StudioRoute =
  | 'home'
  | 'create-video'
  | 'script-writer'
  | 'storyboard'
  | 'voice-studio'
  | 'character-studio'
  | 'image-gen'
  | 'video-gen'
  | 'sound-studio'
  | 'video-editor'
  | 'projects'
  | 'media-library'
  | 'templates'
  | 'brand-kit'
  | 'billing'
  | 'settings'
  | 'sign-in';

export const OWNER_EMAIL = 'pawanbhokare2002@gmail.com';

export interface UserSession {
  email: string;
  name: string;
  initials: string;
  isOwner: boolean;
  planName: 'Owner Free' | 'Basic' | 'Advance' | 'Pro';
  creditsRemaining: number | 'Unlimited';
}

export interface ProjectItem {
  id: string;
  title: string;
  duration: string;
  aspectRatio: '16:9' | '9:16';
  language: string;
  genre: string;
  scenesCount: number;
  statusLabel: string;
  statusVariant: 'status' | 'success' | 'warning';
  actionLabel: string;
  targetRoute: StudioRoute;
  thumbnail: string;
  progress?: number;
}

export interface StudioScene {
  id: string;
  sceneNumber: number;
  title: string;
  subtitle: string;
  badge: string;
  caption: string;
  cameraCue: string;
  timeRange: string;
  durationSec: number;
  img: string;
}

export interface CharacterProfile {
  id: string;
  name: string;
  role: string;
  details: string;
  language: string;
  avatar: string;
  locked: boolean;
}

export interface VoiceProfile {
  id: string;
  name: string;
  tagline: string;
  details: string;
  sampleLine: string;
  langCode: string;
  accentTone: 'primary' | 'secondary';
}

export interface PlanTier {
  id: 'basic' | 'advance' | 'pro';
  name: 'Basic' | 'Advance' | 'Pro';
  audience: string;
  badge: string;
  priceInr: number;
  credits: number;
  features: string[];
  accent: 'neutral' | 'secondary' | 'primary';
}

export interface ScriptScene {
  sceneNumber: number;
  heading: string;
  narration: string;
  visualCue: string;
  sfx: string;
}
