import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Piano } from './Piano';
import { NOTE_FREQUENCIES } from '../lib/audio';
import { Play, Pause, SkipForward, RotateCcw, Mic, Music2, Volume2, Clock, Star } from 'lucide-react';
import type { Note } from '../types';

interface Song {
  id: string;
  title: string;
  artist: string;
  tempo: number;
  duration: number;
  difficulty: 'easy' | 'medium' | 'hard';
  notes: { note: Note; time: number; duration: number }[];
  backingTrack?: string;
}

const SONGS: Song[] = [
  {
    id: 'fur-elise',
    title: 'Für Elise',
    artist: 'Beethoven',
    tempo: 120,
    duration: 180,
    difficulty: 'medium',
    notes: [
      { note: 'E5', time: 0, duration: 0.5 },
      { note: 'D#5', time: 0.5, duration: 0.5 },
      { note: 'E5', time: 1, duration: 0.5 },
      { note: 'D#5', time: 1.5, duration: 0.5 },
      { note: 'E5', time: 2, duration: 0.5 },
      { note: 'B4', time: 2.5, duration: 0.5 },
      { note: 'D5', time: 3, duration: 0.5 },
      { note: 'C5', time: 3.5, duration: 0.5 },
      { note: 'A4', time: 4, duration: 1 },
    ],
  },
  {
    id: 'twinkle',
    title: 'Twinkle Twinkle Little Star',
    artist: 'Traditional',
    tempo: 100,
    duration: 30,
    difficulty: 'easy',
    notes: [
      { note: 'C4', time: 0, duration: 0.5 },
      { note: 'C4', time: 0.5, duration: 0.5 },
      { note: 'G4', time: 1, duration: 0.5 },
      { note: 'G4', time: 1.5, duration: 0.5 },
      { note: 'A4', time: 2, duration: 0.5 },
      { note: 'A4', time: 2.5, duration: 0.5 },
      { note: 'G4', time: 3, duration: 1 },
      { note: 'F4', time: 4, duration: 0.5 },
      { note: 'F4', time: 4.5, duration: 0.5 },
      { note: 'E4', time: 5, duration: 0.5 },
      { note: 'E4', time: 5.5, duration: 0.5 },
      { note: 'D4', time: 6, duration: 0.5 },
      { note: 'D4', time: 6.5, duration: 0.5 },
      { note: 'C4', time: 7, duration: 1 },
    ],
  },
  {
    id: 'ode-to-joy',
    title: 'Ode to Joy',
    artist: 'Beethoven',
    tempo: 110,
    duration: 45,
    difficulty: 'easy',
    notes: [
      { note: 'E4', time: 0, duration: 0.5 },
      { note: 'E4', time: 0.5, duration: 0.5 },
      { note: 'F4', time: 1, duration: 0.5 },
      { note: 'G4', time: 1.5, duration: 0.5 },
      { note: 'G4', time: 2, duration: 0.5 },
      { note: 'F4', time: 2.5, duration: 0.5 },
      { note: 'E4', time: 3, duration: 0.5 },
      { note: 'D4', time: 3.5, duration: 0.5 },
      { note: 'C4', time: 4, duration: 0.5 },
      { note: 'C4', time: 4.5, duration: 0.5 },
      { note: 'D4', time: 5, duration: 0.5 },
      { note: 'E4', time: 5.5, duration: 0.5 },
      { note: 'E4', time: 6, duration: 0.75 },
      { note: 'D4', time: 6.75, duration: 0.25 },
      { note: 'D4', time: 7, duration: 1 },
    ],
  },
  {
    id: 'canon-in-d',
    title: 'Canon in D (Simplified)',
    artist: 'Pachelbel',
    tempo: 80,
    duration: 60,
    difficulty: 'hard',
    notes: [
      { note: 'C5', time: 0, duration: 0.5 },
      { note: 'B4', time: 0.5, duration: 0.5 },
      { note: 'A4', time: 1, duration: 0.5 },
      { note: 'G4', time: 1.5, duration: 0.5 },
      { note: 'F4', time: 2, duration: 0.5 },
      { note: 'E4', time: 2.5, duration: 0.5 },
      { note: 'D4', time: 3, duration: 0.5 },
      { note: 'C4', time: 3.5, duration: 0.5 },
    ],
  },
];

export const ConcertMode: React.FC = () => {
  const [selectedSong, setSelectedSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [score, setScore] = useState({ hit: 0, missed: 0, extra: 0 });
  const [streak, setStreak] = useState(0);
  const [activeNotes, setActiveNotes] = useState<Set<Note>>(new Set());
  const [upcomingNotes, setUpcomingNotes] = useState<{ note: Note; time: number }[]>([]);
  const [playedNotes, setPlayedNotes] = useState<string[]>([]);
  const intervalRef = useRef<number | null>(null);

  const startConcert = (song: Song) => {
    setSelectedSong(song);
    setIsPlaying(true);
    setCurrentTime(0);
    setScore({ hit: 0, missed: 0, extra: 0 });
    setStreak(0);
    setPlayedNotes([]);
    setUpcomingNotes(song.notes.map(n => ({ note: n.note, time: n.time })));
  };

  const stopConcert = () => {
    setIsPlaying(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  const restartConcert = () => {
    if (selectedSong) {
      setCurrentTime(0);
      setScore({ hit: 0, missed: 0, extra: 0 });
      setStreak(0);
      setPlayedNotes([]);
      setUpcomingNotes(selectedSong.notes.map(n => ({ note: n.note, time: n.time })));
      setIsPlaying(true);
    }
  };

  useEffect(() => {
    if (isPlaying && selectedSong) {
      intervalRef.current = window.setInterval(() => {
        setCurrentTime(prev => {
          const next = prev + 0.05;
          if (next >= selectedSong.duration) {
            stopConcert();
            return prev;
          }
          return next;
        });
      }, 50);
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, selectedSong]);

  useEffect(() => {
    if (!selectedSong || !isPlaying) return;

    const missed = upcomingNotes.filter(n => n.time < currentTime - 0.5 && !playedNotes.includes(n.note + n.time));
    if (missed.length > 0) {
      setScore(prev => ({ ...prev, missed: prev.missed + missed.length }));
      setStreak(0);
      setUpcomingNotes(prev => prev.filter(n => !missed.includes(n)));
    }
  }, [currentTime, upcomingNotes, playedNotes, selectedSong, isPlaying]);

  const handleNotePlay = useCallback((note: Note) => {
    if (!selectedSong || !isPlaying) return;

    const nearestNoteIndex = upcomingNotes.findIndex(n =>
      n.note === note &&
      Math.abs(n.time - currentTime) < 0.5
    );

    if (nearestNoteIndex !== -1) {
      const matchedNote = upcomingNotes[nearestNoteIndex];
      setScore(prev => ({ ...prev, hit: prev.hit + 1 }));
      setStreak(prev => prev + 1);
      setPlayedNotes(prev => [...prev, matchedNote.note + matchedNote.time]);
      setUpcomingNotes(prev => prev.filter((_, i) => i !== nearestNoteIndex));
    } else {
      setScore(prev => ({ ...prev, extra: prev.extra + 1 }));
      setStreak(0);
    }
  }, [selectedSong, isPlaying, upcomingNotes, currentTime]);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-emerald-400';
      case 'medium': return 'text-amber-400';
      case 'hard': return 'text-rose-400';
      default: return 'text-neutral-400';
    }
  };

  const accuracy = score.hit + score.missed + score.extra > 0
    ? Math.round((score.hit / (score.hit + score.missed + score.extra)) * 100)
    : 0;

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">Concert Mode</h2>
        <p className="text-neutral-400">Perform songs with scoring and timing</p>
      </div>

      {!selectedSong ? (
        <div className="grid md:grid-cols-2 gap-4">
          {SONGS.map(song => (
            <div
              key={song.id}
              className={`
                bg-gradient-to-br from-neutral-800 to-neutral-900
                border border-neutral-700 rounded-xl p-6
                cursor-pointer transition-all hover:border-neutral-600
                hover:shadow-lg
              `}
              onClick={() => startConcert(song)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                  <Music2 className="w-6 h-6 text-white" />
                </div>
                <span className={`text-sm capitalize ${getDifficultyColor(song.difficulty)}`}>
                  {song.difficulty}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-1">{song.title}</h3>
              <p className="text-neutral-400 text-sm mb-4">{song.artist}</p>
              <div className="flex items-center gap-4 text-neutral-500 text-sm">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {song.duration}s
                </div>
                <div className="flex items-center gap-1">
                  <Volume2 className="w-4 h-4" />
                  {song.tempo} BPM
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-white">{selectedSong.title}</h3>
              <p className="text-neutral-400">{selectedSong.artist}</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={restartConcert}
                className="p-2 bg-neutral-800 text-neutral-400 rounded-lg hover:bg-neutral-700 transition"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
              <button
                onClick={stopConcert}
                className="px-4 py-2 bg-neutral-800 text-neutral-200 rounded-lg hover:bg-neutral-700 transition"
              >
                Exit
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-neutral-800/50 rounded-xl p-4 text-center">
              <div className="text-3xl font-bold text-white">{accuracy}%</div>
              <div className="text-sm text-neutral-400">Accuracy</div>
            </div>
            <div className="bg-neutral-800/50 rounded-xl p-4 text-center">
              <div className="text-3xl font-bold text-amber-400">{streak}</div>
              <div className="text-sm text-neutral-400">Streak</div>
            </div>
            <div className="bg-neutral-800/50 rounded-xl p-4 text-center">
              <div className="text-3xl font-bold text-emerald-400">{score.hit}</div>
              <div className="text-sm text-neutral-400">Hit</div>
            </div>
            <div className="bg-neutral-800/50 rounded-xl p-4 text-center">
              <div className="text-3xl font-bold text-rose-400">{score.missed}</div>
              <div className="text-sm text-neutral-400">Missed</div>
            </div>
          </div>

          <div className="relative h-32 bg-neutral-800/50 rounded-xl mb-6 overflow-hidden">
            <div className="absolute inset-0 flex items-end justify-center pb-2">
              {upcomingNotes.slice(0, 10).map((n, i) => {
                const distance = (n.time - currentTime) * 50;
                if (distance < -50 || distance > 300) return null;
                return (
                  <div
                    key={i}
                    className="absolute w-10 h-6 bg-blue-500 rounded flex items-center justify-center text-xs text-white font-bold transition-all"
                    style={{
                      bottom: `${50 + (i * 10)}%`,
                      right: `${distance}px`,
                    }}
                  >
                    {n.note.replace(/\d/g, '')}
                  </div>
                );
              })}
              <div className="absolute bottom-0 left-1/2 w-1 h-full bg-amber-500/50" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 text-center text-xs text-neutral-500 pb-1">
              Hit Line
            </div>
          </div>

          <div className="mb-4">
            <div className="flex justify-between text-sm text-neutral-500 mb-1">
              <span>{Math.floor(currentTime)}s</span>
              <span>{selectedSong.duration}s</span>
            </div>
            <div className="h-2 bg-neutral-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-blue-400 transition-all"
                style={{ width: `${(currentTime / selectedSong.duration) * 100}%` }}
              />
            </div>
          </div>

          {!isPlaying && (
            <div className="text-center py-12 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-xl mb-6">
              <Star className="w-16 h-16 text-amber-400 mx-auto mb-4" />
              <div className="text-2xl font-bold text-white mb-2">Song Complete!</div>
              <div className="text-neutral-400 mb-2">
                Final Score: {accuracy}% accuracy
              </div>
              <div className="text-lg font-semibold text-emerald-400">
                {score.hit} notes hit, {score.missed} missed, {score.extra} extra
              </div>
            </div>
          )}

          <Piano
            activeNotes={activeNotes}
            showLabels={true}
            onNotePlay={handleNotePlay}
          />
        </div>
      )}
    </div>
  );
};
