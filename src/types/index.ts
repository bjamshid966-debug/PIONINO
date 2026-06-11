export type Note = string;

export interface PianoKey {
  note: Note;
  isBlack: boolean;
  frequency: number;
}

export interface Melody {
  id: string;
  name: string;
  artist: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  notes: { note: Note; duration: number; timestamp: number }[];
  category: string;
  tempo: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: Date;
  progress: number;
  target: number;
}

export interface SessionStats {
  notesPlayed: number;
  correctNotes: number;
  wrongNotes: number;
  duration: number;
  date: Date;
  melody?: string;
}

export interface UserStats {
  totalNotes: number;
  totalSessions: number;
  totalTime: number;
  averageAccuracy: number;
  streak: number;
  lastPlayed: Date;
  melodiesCompleted: string[];
  achievements: string[];
}

export type ViewMode =
  | 'home'
  | 'learning'
  | 'concert'
  | 'visualization'
  | 'stats'
  | 'settings'
  | 'effects'
  | 'achievements'
  | 'improvisation'
  | 'library';

export interface EffectSettings {
  reverb: number;
  chorus: number;
  delay: number;
  tremolo: number;
}

export interface KeyboardSettings {
  octave: number;
  velocity: number;
  layout: 'default' | 'compact' | 'full';
  showLabels: boolean;
  keyBindings: Record<string, string>;
}
