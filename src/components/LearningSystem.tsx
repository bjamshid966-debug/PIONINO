import React, { useState, useEffect, useCallback } from 'react';
import { Piano } from './Piano';
import { NOTE_FREQUENCIES } from '../lib/audio';
import { Play, Pause, RotateCcw, Trophy, Target, Music, ChevronRight } from 'lucide-react';
import type { Note } from '../types';

type LessonType = 'notes' | 'scales' | 'chords' | 'sight-reading';
type Difficulty = 'beginner' | 'intermediate' | 'advanced';

interface Lesson {
  id: string;
  type: LessonType;
  name: string;
  description: string;
  difficulty: Difficulty;
  targetNotes: Note[];
  instructions: string;
}

const SCALES: Record<string, Note[]> = {
  'C Major': ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'],
  'G Major': ['G4', 'A4', 'B4', 'C5', 'D5', 'E5', 'F#5', 'G5'],
  'D Major': ['D4', 'E4', 'F#4', 'G4', 'A4', 'B4', 'C#5', 'D5'],
  'A Minor': ['A4', 'B4', 'C5', 'D5', 'E5', 'F5', 'G5', 'A5'],
};

const CHORDS: Record<string, Note[]> = {
  'C Major': ['C4', 'E4', 'G4'],
  'G Major': ['G4', 'B4', 'D5'],
  'A Minor': ['A4', 'C5', 'E5'],
  'F Major': ['F4', 'A4', 'C5'],
  'D Minor': ['D4', 'F4', 'A4'],
  'E Minor': ['E4', 'G4', 'B4'],
};

const LESSONS: Lesson[] = [
  { id: 'n1', type: 'notes', name: 'Middle C', description: 'Learn to find Middle C', difficulty: 'beginner', targetNotes: ['C4'], instructions: 'Press Middle C when prompted' },
  { id: 'n2', type: 'notes', name: 'D and E', description: 'Learn D and E notes', difficulty: 'beginner', targetNotes: ['D4', 'E4'], instructions: 'Press the highlighted notes' },
  { id: 'n3', type: 'notes', name: 'F G A', description: 'Learn F, G, and A', difficulty: 'beginner', targetNotes: ['F4', 'G4', 'A4'], instructions: 'Press each note in sequence' },
  { id: 's1', type: 'scales', name: 'C Major Scale', description: 'Learn the basic major scale', difficulty: 'beginner', targetNotes: SCALES['C Major'], instructions: 'Play the C Major scale ascending' },
  { id: 's2', type: 'scales', name: 'G Major Scale', description: 'First sharp scale', difficulty: 'intermediate', targetNotes: SCALES['G Major'], instructions: 'Play the G Major scale' },
  { id: 'c1', type: 'chords', name: 'C Major Chord', description: 'Basic major chord', difficulty: 'beginner', targetNotes: CHORDS['C Major'], instructions: 'Press all three notes together' },
  { id: 'c2', type: 'chords', name: 'Basic Progression', description: 'C - G - Am - F', difficulty: 'intermediate', targetNotes: [...CHORDS['C Major'], ...CHORDS['G Major'], ...CHORDS['A Minor'], ...CHORDS['F Major']], instructions: 'Play each chord in sequence' },
  { id: 'sr1', type: 'sight-reading', name: 'Simple Melody', description: 'Read and play a simple melody', difficulty: 'beginner', targetNotes: ['C4', 'D4', 'E4', 'F4', 'G4', 'F4', 'E4', 'D4', 'C4'], instructions: 'Play the notes as they appear' },
];

export const LearningSystem: React.FC = () => {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [currentNoteIndex, setCurrentNoteIndex] = useState(0);
  const [score, setScore] = useState({ correct: 0, wrong: 0 });
  const [isPlaying, setIsPlaying] = useState(false);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [lessonsCompleted, setLessonsCompleted] = useState<Set<string>>(new Set());

  const currentTarget = selectedLesson?.targetNotes[currentNoteIndex];

  const handleNotePlay = useCallback((note: Note) => {
    if (!selectedLesson || !isPlaying) return;

    if (note === currentTarget) {
      setFeedback('correct');
      setScore(prev => ({ ...prev, correct: prev.correct + 1 }));
      setTimeout(() => {
        setFeedback('none');
        if (currentNoteIndex < selectedLesson.targetNotes.length - 1) {
          setCurrentNoteIndex(prev => prev + 1);
        } else {
          setIsPlaying(false);
          setLessonsCompleted(prev => new Set(prev).add(selectedLesson.id));
        }
      }, 300);
    } else {
      setFeedback('wrong');
      setScore(prev => ({ ...prev, wrong: prev.wrong + 1 }));
      setTimeout(() => setFeedback('none'), 300);
    }
  }, [selectedLesson, isPlaying, currentTarget, currentNoteIndex]);

  const startLesson = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setCurrentNoteIndex(0);
    setScore({ correct: 0, wrong: 0 });
    setIsPlaying(true);
    setFeedback('none');
  };

  const restartLesson = () => {
    if (selectedLesson) {
      setCurrentNoteIndex(0);
      setScore({ correct: 0, wrong: 0 });
      setIsPlaying(true);
      setFeedback('none');
    }
  };

  const stopLesson = () => {
    setIsPlaying(false);
    setSelectedLesson(null);
    setCurrentNoteIndex(0);
    setScore({ correct: 0, wrong: 0 });
  };

  const getDifficultyColor = (difficulty: Difficulty) => {
    switch (difficulty) {
      case 'beginner': return 'text-emerald-400';
      case 'intermediate': return 'text-amber-400';
      case 'advanced': return 'text-rose-400';
    }
  };

  const getTypeIcon = (type: LessonType) => {
    switch (type) {
      case 'notes': return <Target className="w-4 h-4" />;
      case 'scales': return <Music className="w-4 h-4" />;
      case 'chords': return <Trophy className="w-4 h-4" />;
      case 'sight-reading': return <ChevronRight className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">Learning System</h2>
        <p className="text-neutral-400">Master piano with structured lessons</p>
      </div>

      {!selectedLesson ? (
        <div className="grid gap-4">
          {['beginner', 'intermediate', 'advanced'].map(difficulty => {
            const difficultyLessons = LESSONS.filter(l => l.difficulty === difficulty);
            if (difficultyLessons.length === 0) return null;

            return (
              <div key={difficulty}>
                <h3 className={`text-lg font-semibold mb-3 capitalize ${getDifficultyColor(difficulty as Difficulty)}`}>
                  {difficulty}
                </h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {difficultyLessons.map(lesson => (
                    <div
                      key={lesson.id}
                      className={`
                        bg-gradient-to-br from-neutral-800 to-neutral-900
                        border border-neutral-700 rounded-xl p-4
                        cursor-pointer transition-all hover:border-neutral-600
                        ${lessonsCompleted.has(lesson.id) ? 'ring-2 ring-emerald-500/50' : ''}
                      `}
                      onClick={() => startLesson(lesson)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className={`flex items-center gap-2 text-neutral-400`}>
                          {getTypeIcon(lesson.type)}
                          <span className="text-xs capitalize">{lesson.type.replace('-', ' ')}</span>
                        </div>
                        {lessonsCompleted.has(lesson.id) && (
                          <Trophy className="w-5 h-5 text-emerald-400" />
                        )}
                      </div>
                      <h4 className="text-white font-semibold mb-1">{lesson.name}</h4>
                      <p className="text-sm text-neutral-500">{lesson.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-white">{selectedLesson.name}</h3>
              <p className="text-neutral-400">{selectedLesson.instructions}</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={restartLesson}
                className="p-2 bg-neutral-800 text-neutral-400 rounded-lg hover:bg-neutral-700 transition"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
              <button
                onClick={stopLesson}
                className="px-4 py-2 bg-neutral-800 text-neutral-200 rounded-lg hover:bg-neutral-700 transition"
              >
                Exit
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="bg-neutral-800/50 rounded-xl p-4 text-center">
              <div className="text-3xl font-bold text-white">{currentNoteIndex + 1}/{selectedLesson.targetNotes.length}</div>
              <div className="text-sm text-neutral-400">Progress</div>
            </div>
            <div className="bg-neutral-800/50 rounded-xl p-4 text-center">
              <div className="text-3xl font-bold text-emerald-400">{score.correct}</div>
              <div className="text-sm text-neutral-400">Correct</div>
            </div>
            <div className="bg-neutral-800/50 rounded-xl p-4 text-center">
              <div className="text-3xl font-bold text-rose-400">{score.wrong}</div>
              <div className="text-sm text-neutral-400">Wrong</div>
            </div>
          </div>

          {isPlaying && currentTarget && (
            <div className={`
              text-center py-8 rounded-xl mb-6 transition-colors
              ${feedback === 'correct' ? 'bg-emerald-500/20' : feedback === 'wrong' ? 'bg-rose-500/20' : 'bg-neutral-800/50'}
            `}>
              <div className="text-sm text-neutral-400 mb-2">Play this note</div>
              <div className={`
                text-6xl font-bold
                ${feedback === 'correct' ? 'text-emerald-400' : feedback === 'wrong' ? 'text-rose-400' : 'text-white'}
              `}>
                {currentTarget.replace(/\d/g, '')}
              </div>
              <div className="text-lg text-neutral-500">{currentTarget.slice(-1)}</div>
            </div>
          )}

          {!isPlaying && selectedLesson && (
            <div className="text-center py-12 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-xl mb-6">
              <Trophy className="w-16 h-16 text-emerald-400 mx-auto mb-4" />
              <div className="text-2xl font-bold text-white mb-2">Lesson Complete!</div>
              <div className="text-neutral-400 mb-4">
                Accuracy: {Math.round((score.correct / selectedLesson.targetNotes.length) * 100)}%
              </div>
              <button
                onClick={restartLesson}
                className="px-6 py-3 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition"
              >
                Try Again
              </button>
            </div>
          )}

          <Piano
            highlightKeys={isPlaying ? new Set([currentTarget!]) : undefined}
            showLabels={true}
            onNotePlay={handleNotePlay}
          />
        </div>
      )}
    </div>
  );
};
