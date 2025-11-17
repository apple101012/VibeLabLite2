export interface Project {
  id: string;
  user_id: string;
  name: string;
  lyrics: string | null;
  bpm: number | null;
  key: string | null;
  theme: string;
  created_at: string;
  updated_at: string;
}

export interface Track {
  id: string;
  project_id: string;
  type: 'beat' | 'vocal';
  file_path: string;
  position: number;
  effects: AudioEffects | null;
  created_at: string;
}

export interface Region {
  id: string;
  track_id: string;
  file_path: string;
  start_time: number;
  duration: number;
  trim_start: number;
  trim_end: number;
  fx_overrides: AudioEffects | null;
  created_at: string;
}

export interface AudioEffects {
  autotune?: {
    enabled: boolean;
    strength: number;
    key?: string;
  };
  reverb?: {
    enabled: boolean;
    wet: number;
    decay: number;
  };
  compression?: {
    enabled: boolean;
    threshold: number;
    ratio: number;
  };
  eq?: {
    enabled: boolean;
    low: number;
    mid: number;
    high: number;
  };
  noiseReduction?: {
    enabled: boolean;
    amount: number;
  };
}

export interface UserPreferences {
  id: string;
  user_id: string;
  theme: string;
  created_at: string;
  updated_at: string;
}

export type ThemeName = 'vibrant-modern' | 'studio-pro' | 'neon-night' | 'soft-creator' | 'bright-air';

export interface Theme {
  name: ThemeName;
  displayName: string;
  colors: {
    background: string;
    panel: string;
    accent: string;
    playhead: string;
    button: string;
    text: string;
    textMuted: string;
    border: string;
    trackColors: {
      beat: string[];
      vocal1: string[];
      vocal2: string[];
    };
  };
}
