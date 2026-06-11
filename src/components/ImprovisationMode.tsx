import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Piano } from './Piano';
import { NOTE_FREQUENCIES } from '../lib/audio';
import { Sparkles, CircleDot, Play, RotateCcw, Mic, Square, Waves, Settings, Zap, Target } from 'lucide-react';
import type { Note } from '../types';

type ImprovMode = 'freestyle' | 'guided' | 'backing';
type ChordProgression = { name: string; chords: Note[][]; duration: number };

const CHORD_PROGRESSIONS: ChordProgression[] = [
  {
    name: 'Pop Progression (I-V-vi-IV)',
    chords: [
      ['C4', 'E4', 'G4'],
      ['G4', 'B4', 'D5'],
      ['A4', 'C5', 'E5'],
      ['F4', 'A4', 'C5'],
    ],
    duration: 4,
  },
  {
    name: 'Jazz (ii-V-I)',
    chords: [
      ['D4', 'F4', 'A4'],
      ['G4', 'B4', 'D5'],
      ['C4', 'E4', 'G4'],
    ],
    duration: 4,
  },
  {
    name: 'Blues (12-bar)',
    chords: [
      ['C4', 'E4', 'G4'],
      ['C4', 'E4', 'G4'],
      ['F4', 'A4', 'C5'],
      ['F4', 'A4', 'C5'],
      ['C4', 'E4', 'G4'],
      ['C4', 'E4', 'G4'],
      ['G4', 'B4', 'D5'],
      ['G4', 'B4', 'D5'],
      ['C4', 'E4', 'G4'],
      ['C4', 'E4', 'G4'],
      ['G4', 'B4', 'D5'],
      ['G4', 'B4', 'D5'],
    ],
    duration: 8,
  },
  {
    name: 'Pachelbel Canon',
    chords: [
      ['C4', 'E4', 'G4'],
      ['G3', 'D4', 'G4'],
      ['A3', 'E4', 'A4'],
      ['F3', 'C4', 'F4'],
    ],
    duration: 4,
  },
];

const SCALES: Record<string, Note[]> = {
  'C Major': ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'],
  'C Pentatonic': ['C4', 'D4', 'E4', 'G4', 'A4', 'C5'],
  'C Blues': ['C4', 'Eb4', 'F4', 'Gb4', 'G4', 'Bb4', 'C5'],
  'A Minor': ['A4', 'B4', 'C5', 'D5', 'E5', 'F5', 'G5', 'A5'],
};

const IMPROV_PROMPTS = [
  'Play something smooth and flowing',
  'Try playing only in the upper register',
  'Play with short, staccato notes',
  'Emphasize the lower notes',
  'Play a gentle melody',
  'Experiment with dynamics',
  'Use lots of black keys',
  'Play fast and energetic',
];

export const ImprovisationMode: React.FC = () => {
  const [mode, setMode] = useState<ImprovMode>('freestyle');
  const [isRecording, setIsRecording] = useState(false);
  const [recordedNotes, setRecordedNotes] = useState<{ note: Note; time: number }[]>([]);
  const [currentChordIndex, setCurrentChordIndex] = useState(0);
  const [selectedProgression, setSelectedProgression] = useState<ChordProgression | null>(null);
  const [currentPrompt, setCurrentPrompt] = useState<string>(IMPROV_PROMPTS[0]);
  const [selectedScale, setSelectedScale] = useState<string>('C Major');
  const [playTime, setPlayTime] = useState(0);
  const [noteCount, setNoteCount] = useState(0);
  const [highlightedNotes, setHighlightedNotes] = useState<Set<Note>>(new Set());
  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  const startRecording = () => {
    setIsRecording(true);
    setRecordedNotes([]);
    setNoteCount(0);
    startTimeRef.current = Date.now();
    setCurrentPrompt(IMPROV_PROMPTS[Math.floor(Math.random() * IMPROV_PROMPTS.length)]);
  };

  const stopRecording = () => {
    setIsRecording(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  const playRecording = () => {
    if (recordedNotes.length === 0) return;

    let noteIndex = 0;
    const startTime = Date.now();
    const duration = recordedNotes[recordedNotes.length - 1]?.time || 0;

    const playInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      while (noteIndex < recordedNotes.length && recordedNotes[noteIndex].time <= elapsed) {
        noteIndex++;
      }
      if (elapsed > duration) {
        clearInterval(playInterval);
      }
    }, 50);
  };

  useEffect(() => {
    if (isRecording) {
      timerRef.current = window.setInterval(() => {
        setPlayTime(Math.floor((Date.now() - startTimeRef.current) / 1000));
      }, 100);
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isRecording]);

  useEffect(() => {
    if (mode === 'backing' && selectedProgression && isRecording) {
      timerRef.current = window.setInterval(() => {
        const totalDuration = selectedProgression.chords.length * selectedProgression.duration * 1000;
        const elapsed = Date.now() - startTimeRef.current;
        const adjustedElapsed = elapsed % totalDuration;
        const chordIndex = Math.floor(adjustedElapsed / (selectedProgression.duration * 1000));
        setCurrentChordIndex(chordIndex);
        const currentChord = selectedProgression.chords[chordIndex];
        setHighlightedNotes(new Set(currentChord));
      }, 100);
    } else if (mode === 'guided') {
      const scale = SCALES[selectedScale];
      setHighlightedNotes(new Set(scale));
    } else {
      setHighlightedNotes(new Set());
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [mode, selectedProgression, selectedScale, isRecording]);

  const handleNotePlay = useCallback((note: Note) => {
    if (isRecording) {
      const time = Date.now() - startTimeRef.current;
      setRecordedNotes(prev => [...prev, { note, time }]);
      setNoteCount(prev => prev + 1);
    }
  }, [isRecording]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">Improvisation Mode</h2>
        <p className="text-neutral-400">Explore and create your own music</p>
      </div>

      <div className="flex flex-wrap gap-3 justify-center">
        {[
          { id: 'freestyle' as ImprovMode, label: 'Freestyle', icon: <Sparkles className="w-4 h-4" /> },
          { id: 'guided' as ImprovMode, label: 'Guided', icon: <Target className="w-4 h-4" /> },
          { id: 'backing' as ImprovMode, label: 'With Chords', icon: <Waves className="w-4 h-4" /> },
        ].map(m => (
          <button
            key={m.id}
            onClick={() => setMode(m.id)}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-lg transition
              ${mode === m.id
                ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white'
                : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
              }
            `}
          >
            {m.icon}
            {m.label}
          </button>
        ))}
      </div>

      {mode === 'guided' && (
        <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Select Scale</h3>
          <div className="flex flex-wrap gap-2">
            {Object.keys(SCALES).map(scale => (
              <button
                key={scale}
                onClick={() => setSelectedScale(scale)}
                className={`
                  px-4 py-2 rounded-lg text-sm transition
                  ${selectedScale === scale
                    ? 'bg-blue-500 text-white'
                    : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
                  }
                `}
              >
                {scale}
              </button>
            ))}
          </div>
        </div>
      )}

      {mode === 'backing' && (
        <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Select Chord Progression</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {CHORD_PROGRESSIONS.map(progression => (
              <div
                key={progression.name}
                onClick={() => {
                  setSelectedProgression(progression);
                  setCurrentChordIndex(0);
                }}
                className={`
                  p-4 rounded-lg border cursor-pointer transition
                  ${selectedProgression?.name === progression.name
                    ? 'bg-purple-500/20 border-purple-500/50'
                    : 'bg-neutral-900 border-neutral-800 hover:border-neutral-700'
                  }
                `}
              >
                <div className="font-semibold text-white mb-1">{progression.name}</div>
                <div className="text-sm text-neutral-400">
                  {progression.chords.length} chords, {progression.duration}s each
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/30 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-400" />
            <span className="text-lg font-semibold text-white">
              {currentPrompt}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-white">{formatTime(playTime)}</div>
            <div className="text-sm text-neutral-400">Duration</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-400">{noteCount}</div>
            <div className="text-sm text-neutral-400">Notes Played</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-400">{recordedNotes.length}</div>
            <div className="text-sm text-neutral-400">Recorded</div>
          </div>
        </div>

        <div className="flex justify-center gap-4">
          {!isRecording ? (
            <button
              onClick={startRecording}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl hover:opacity-90 transition"
            >
              <Mic className="w-5 h-5" />
              Start Improvising
            </button>
          ) : (
            <button
              onClick={stopRecording}
              className="flex items-center gap-2 px-6 py-3 bg-rose-500 text-white rounded-xl hover:bg-rose-600 transition"
            >
              <Square className="w-5 h-5" />
              Stop
            </button>
          )}
          {recordedNotes.length > 0 && (
            <button
              onClick={playRecording}
              className="flex items-center gap-2 px-6 py-3 bg-neutral-800 text-white rounded-xl hover:bg-neutral-700 transition"
            >
              <Play className="w-5 h-5" />
              Play Back
            </button>
          )}
          <button
            onClick={() => {
              setRecordedNotes([]);
              setNoteCount(0);
              setPlayTime(0);
            }}
            className="flex items-center gap-2 px-6 py-3 bg-neutral-800 text-neutral-400 rounded-xl hover:bg-neutral-700 transition"
          >
            <RotateCcw className="w-5 h-5" />
            Reset
          </button>
        </div>
      </div>

      {mode === 'backing' && selectedProgression && isRecording && (
        <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-neutral-400">Chord {currentChordIndex + 1} / {selectedProgression.chords.length}</span>
            <div className="flex gap-2">
              {selectedProgression.chords.map((chord, i) => (
                <div
                  key={i}
                  className={`
                    w-4 h-4 rounded-full transition
                    ${i === currentChordIndex
                      ? 'bg-purple-500 scale-125'
                      : 'bg-neutral-700'
                    }
                  `}
                />
              ))}
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-white">
              {selectedProgression.chords[currentChordIndex].join(' - ')}
            </div>
          </div>
        </div>
      )}

      <Piano
        highlightKeys={highlightedNotes}
        showLabels={true}
        onNotePlay={handleNotePlay}
      />
    </div>
  );
};
