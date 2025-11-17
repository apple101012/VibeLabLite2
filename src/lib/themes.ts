import { Theme, ThemeName } from '../types';

export const themes: Record<ThemeName, Theme> = {
  'vibrant-modern': {
    name: 'vibrant-modern',
    displayName: 'Vibe Pop',
    colors: {
      background: '#1A1C25',
      panel: '#202330',
      accent: '#B794F4',
      playhead: '#F687B3',
      button: '#9F7AEA',
      text: '#E2E8F0',
      textMuted: '#94A3B8',
      border: '#2D3748',
      trackColors: {
        beat: ['#8B5CF6', '#C4B5FD'],
        vocal1: ['#EC4899', '#F472B6'],
        vocal2: ['#EF4444', '#FCA5A5'],
      },
    },
  },
  'studio-pro': {
    name: 'studio-pro',
    displayName: 'Studio Pro',
    colors: {
      background: '#0F172A',
      panel: '#1E293B',
      accent: '#3B82F6',
      playhead: '#60A5FA',
      button: '#2563EB',
      text: '#F1F5F9',
      textMuted: '#94A3B8',
      border: '#334155',
      trackColors: {
        beat: ['#1E40AF', '#60A5FA'],
        vocal1: ['#7C3AED', '#A78BFA'],
        vocal2: ['#0891B2', '#67E8F9'],
      },
    },
  },
  'neon-night': {
    name: 'neon-night',
    displayName: 'Neon Night',
    colors: {
      background: '#000000',
      panel: '#0A0A0A',
      accent: '#06B6D4',
      playhead: '#E879F9',
      button: '#0891B2',
      text: '#F0FDFA',
      textMuted: '#5EEAD4',
      border: '#134E4A',
      trackColors: {
        beat: ['#06B6D4', '#67E8F9'],
        vocal1: ['#E879F9', '#F0ABFC'],
        vocal2: ['#A855F7', '#D8B4FE'],
      },
    },
  },
  'soft-creator': {
    name: 'soft-creator',
    displayName: 'Soft Creator',
    colors: {
      background: '#F8FAFC',
      panel: '#FFFFFF',
      accent: '#8B5CF6',
      playhead: '#EC4899',
      button: '#7C3AED',
      text: '#1E293B',
      textMuted: '#64748B',
      border: '#E2E8F0',
      trackColors: {
        beat: ['#C4B5FD', '#DDD6FE'],
        vocal1: ['#FBCFE8', '#FCE7F3'],
        vocal2: ['#BFDBFE', '#DBEAFE'],
      },
    },
  },
  'bright-air': {
    name: 'bright-air',
    displayName: 'Bright Air',
    colors: {
      background: '#F1F5F9',
      panel: '#FFFFFF',
      accent: '#0EA5E9',
      playhead: '#6366F1',
      button: '#0284C7',
      text: '#0F172A',
      textMuted: '#475569',
      border: '#CBD5E1',
      trackColors: {
        beat: ['#1E40AF', '#3B82F6'],
        vocal1: ['#6366F1', '#818CF8'],
        vocal2: ['#0891B2', '#22D3EE'],
      },
    },
  },
};
