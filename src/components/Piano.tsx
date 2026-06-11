import React, { useEffect, useCallback, useState } from 'react';
import { pianoAudio, NOTE_FREQUENCIES, KEY_MAPPINGS } from '../lib/audio';
import type { Note } from '../types';

interface PianoProps {
  activeNotes?: Set<Note>;
  showLabels?: boolean;
  highlightKeys?: Set<Note>;
  onNotePlay?: (note: Note) => void;
  onNoteStop?: (note: Note) => void;
}

export const Piano: React.FC<PianoProps> = ({
  activeNotes,
  showLabels = true,
  highlightKeys,
  onNotePlay,
  onNoteStop,
}) => {
  const [pressedKeys, setPressedKeys] = useState<Set<Note>>(new Set());
  const [mousePressed, setMousePressed] = useState<Note | null>(null);

  const allNotes = Object.keys(NOTE_FREQUENCIES);

  const whiteNotes = allNotes.filter(n => !n.includes('#'));
  const blackNotes = allNotes.filter(n => n.includes('#'));

  const blackKeyPositions: Record<string, { left: string; width: string }> = {
    'C#3': { left: 'calc(1/14 * 100% - 12px)', width: '24px' },
    'D#3': { left: 'calc(2/14 * 100% - 12px)', width: '24px' },
    'F#3': { left: 'calc(4/14 * 100% - 12px)', width: '24px' },
    'G#3': { left: 'calc(5/14 * 100% - 12px)', width: '24px' },
    'A#3': { left: 'calc(6/14 * 100% - 12px)', width: '24px' },
    'C#4': { left: 'calc(8/14 * 100% - 12px)', width: '24px' },
    'D#4': { left: 'calc(9/14 * 100% - 12px)', width: '24px' },
    'F#4': { left: 'calc(11/14 * 100% - 12px)', width: '24px' },
    'G#4': { left: 'calc(12/14 * 100% - 12px)', width: '24px' },
    'A#4': { left: 'calc(13/14 * 100% - 12px)', width: '24px' },
    'C#5': { left: 'calc(22/35 * 100% - 8px)', width: '16px' },
    'D#5': { left: 'calc(24/35 * 100% - 8px)', width: '16px' },
    'F#5': { left: 'calc(27/35 * 100% - 8px)', width: '16px' },
    'G#5': { left: 'calc(29/35 * 100% - 8px)', width: '16px' },
    'A#5': { left: 'calc(31/35 * 100% - 8px)', width: '16px' },
  };

  const playNote = useCallback((note: Note) => {
    pianoAudio.init();
    pianoAudio.playNote(note, NOTE_FREQUENCIES[note]);
    setPressedKeys(prev => new Set(prev).add(note));
    onNotePlay?.(note);
  }, [onNotePlay]);

  const stopNote = useCallback((note: Note) => {
    pianoAudio.stopNote(note);
    setPressedKeys(prev => {
      const next = new Set(prev);
      next.delete(note);
      return next;
    });
    onNoteStop?.(note);
  }, [onNoteStop]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      const key = e.key.toLowerCase();
      const note = KEY_MAPPINGS[key];
      if (note && !pressedKeys.has(note)) {
        playNote(note);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const note = KEY_MAPPINGS[key];
      if (note) {
        stopNote(note);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [pressedKeys, playNote, stopNote]);

  const isNoteActive = (note: Note) => {
    return pressedKeys.has(note) ||
           activeNotes?.has(note) ||
           mousePressed === note;
  };

  const isNoteHighlighted = (note: Note) => {
    return highlightKeys?.has(note) ?? false;
  };

  const getKeyboardKey = (note: Note): string => {
    const entry = Object.entries(KEY_MAPPINGS).find(([, n]) => n === note);
    return entry ? entry[0].toUpperCase() : '';
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4">
      <div className="relative bg-gradient-to-b from-neutral-900 to-black rounded-lg p-4 pb-2 shadow-2xl border border-neutral-800">
        <div className="relative h-48 md:h-64">
          <div className="flex h-full gap-0.5">
            {whiteNotes.map((note) => (
              <div
                key={note}
                className={`
                  relative flex-1 rounded-b-md cursor-pointer select-none
                  transition-all duration-75
                  ${isNoteActive(note)
                    ? 'bg-gradient-to-b from-amber-100 to-amber-200 shadow-inner'
                    : isNoteHighlighted(note)
                    ? 'bg-gradient-to-b from-blue-100 to-blue-200'
                    : 'bg-gradient-to-b from-white to-gray-100 hover:from-gray-50 hover:to-gray-150'
                  }
                  border border-gray-300
                `}
                onMouseDown={() => {
                  setMousePressed(note);
                  playNote(note);
                }}
                onMouseUp={() => {
                  setMousePressed(null);
                  stopNote(note);
                }}
                onMouseLeave={() => {
                  if (mousePressed === note) {
                    setMousePressed(null);
                    stopNote(note);
                  }
                }}
              >
                <div className="absolute bottom-2 left-0 right-0 text-center text-xs font-mono text-gray-600">
                  {showLabels && (
                    <div>
                      <div className="font-semibold">{note.replace(/\d/g, '')}</div>
                      <div className="text-[10px] text-gray-400">{getKeyboardKey(note)}</div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {blackNotes.map((note) => {
            const position = blackKeyPositions[note];
            if (!position) return null;

            return (
              <div
                key={note}
                className={`
                  absolute top-0 h-[60%] rounded-b-md cursor-pointer select-none
                  transition-all duration-75 z-10
                  ${isNoteActive(note)
                    ? 'bg-gradient-to-b from-neutral-700 to-neutral-800'
                    : isNoteHighlighted(note)
                    ? 'bg-gradient-to-b from-blue-800 to-blue-900'
                    : 'bg-gradient-to-b from-neutral-800 to-black hover:from-neutral-700'
                  }
                  shadow-lg
                `}
                style={{
                  left: position.left,
                  width: position.width,
                }}
                onMouseDown={() => {
                  setMousePressed(note);
                  playNote(note);
                }}
                onMouseUp={() => {
                  setMousePressed(null);
                  stopNote(note);
                }}
                onMouseLeave={() => {
                  if (mousePressed === note) {
                    setMousePressed(null);
                    stopNote(note);
                  }
                }}
              >
                {showLabels && (
                  <div className="absolute bottom-1 left-0 right-0 text-center text-[10px] font-mono text-gray-400">
                    {note.replace(/\d/g, '')}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="text-center text-xs text-neutral-500 mt-2">
          Use keyboard keys (A-L for main octave, Z-M for lower octave) to play
        </div>
      </div>
    </div>
  );
};
