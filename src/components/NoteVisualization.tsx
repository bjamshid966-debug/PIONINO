import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Piano } from './Piano';
import { NOTE_FREQUENCIES } from '../lib/audio';
import { Settings, Eye, Sparkles, Waves, Layers, BarChart3 } from 'lucide-react';
import type { Note } from '../types';

type VisualizationMode = 'falling' | 'wave' | 'bars' | 'nebula';

interface NoteEvent {
  note: Note;
  time: number;
  velocity: number;
  color: string;
}

const NOTE_COLORS: Record<string, string> = {
  'C': '#3b82f6',
  'D': '#8b5cf6',
  'E': '#ec4899',
  'F': '#f97316',
  'G': '#eab308',
  'A': '#22c55e',
  'B': '#06b6d4',
};

export const NoteVisualization: React.FC = () => {
  const [mode, setMode] = useState<VisualizationMode>('falling');
  const [noteHistory, setNoteHistory] = useState<NoteEvent[]>([]);
  const [showStaff, setShowStaff] = useState(true);
  const [staffNotes, setStaffNotes] = useState<{ note: Note; x: number }[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const getNoteColor = (note: Note): string => {
    const noteName = note.replace(/\d/g, '').replace('#', '');
    const isSharp = note.includes('#');
    const baseColor = NOTE_COLORS[noteName] || '#ffffff';
    return isSharp ? baseColor + 'aa' : baseColor;
  };

  const handleNotePlay = useCallback((note: Note) => {
    const event: NoteEvent = {
      note,
      time: Date.now(),
      velocity: 1,
      color: getNoteColor(note),
    };
    setNoteHistory(prev => [...prev.slice(-100), event]);
    setStaffNotes(prev => [...prev.slice(-20), { note, x: 50 }]);
    setIsPlaying(true);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const animate = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const now = Date.now();

      switch (mode) {
        case 'falling':
          animateFalling(ctx, noteHistory, now, canvas.width, canvas.height);
          break;
        case 'wave':
          animateWave(ctx, noteHistory, now, canvas.width, canvas.height);
          break;
        case 'bars':
          animateBars(ctx, noteHistory, now, canvas.width, canvas.height);
          break;
        case 'nebula':
          animateNebula(ctx, noteHistory, now, canvas.width, canvas.height);
          break;
      }

      setStaffNotes(prev => prev.map(n => ({ ...n, x: n.x + 2 })).filter(n => n.x < canvas.width));

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [mode, noteHistory]);

  const animateFalling = (
    ctx: CanvasRenderingContext2D,
    notes: NoteEvent[],
    now: number,
    w: number,
    h: number
  ) => {
    notes.forEach((n, i) => {
      const age = (now - n.time) / 1000;
      const y = age * 200;
      const x = ((Object.keys(NOTE_FREQUENCIES).indexOf(n.note) / Object.keys(NOTE_FREQUENCIES).length) * w);
      const opacity = Math.max(0, 1 - age / 3);
      const size = 30 * n.velocity;

      ctx.shadowBlur = 20;
      ctx.shadowColor = n.color;
      ctx.fillStyle = n.color;
      ctx.globalAlpha = opacity;
      ctx.beginPath();
      ctx.roundRect(x - size / 2, y - size / 2, size, size * 0.6, 5);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(n.note.replace(/\d/g, ''), x, y + 4);
    });
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
  };

  const animateWave = (
    ctx: CanvasRenderingContext2D,
    notes: NoteEvent[],
    now: number,
    w: number,
    h: number
  ) => {
    const centerY = h / 2;
    notes.forEach((n) => {
      const age = (now - n.time) / 1000;
      const x = (age * 100) % w;
      const amplitude = 50 * Math.exp(-age / 2);
      const freq = NOTE_FREQUENCIES[n.note] / 10;
      const y = centerY + Math.sin(age * freq) * amplitude;

      const opacity = Math.max(0, 1 - age / 5);

      ctx.beginPath();
      ctx.arc(x, y, 15, 0, Math.PI * 2);
      ctx.fillStyle = n.color;
      ctx.globalAlpha = opacity;
      ctx.shadowBlur = 10;
      ctx.shadowColor = n.color;
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
  };

  const animateBars = (
    ctx: CanvasRenderingContext2D,
    notes: NoteEvent[],
    now: number,
    w: number,
    h: number
  ) => {
    const barWidth = w / Object.keys(NOTE_FREQUENCIES).length;
    const recentNotes = notes.filter(n => now - n.time < 1000);

    Object.keys(NOTE_FREQUENCIES).forEach((note, i) => {
      const matchingNotes = recentNotes.filter(n => n.note === note);
      const intensity = Math.min(1, matchingNotes.length * 0.2 + (matchingNotes.length > 0 ? 0.3 : 0));
      const barHeight = intensity * (h - 20);

      const color = getNoteColor(note as Note);
      ctx.fillStyle = color;
      ctx.globalAlpha = 0.3 + intensity * 0.7;
      ctx.fillRect(i * barWidth + 5, h - barHeight, barWidth - 10, barHeight);

      if (intensity > 0.5) {
        ctx.shadowBlur = 15;
        ctx.shadowColor = color;
      }
    });
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
  };

  const animateNebula = (
    ctx: CanvasRenderingContext2D,
    notes: NoteEvent[],
    now: number,
    w: number,
    h: number
  ) => {
    notes.forEach((n) => {
      const age = (now - n.time) / 1000;
      const x = (Math.sin(n.time % 1000) + 1) * w / 2;
      const y = (Math.cos(n.time % 800) + 1) * h / 2;
      const size = 20 + Math.sin(age * 5) * 10;
      const opacity = Math.max(0, 1 - age / 4);

      const gradient = ctx.createRadialGradient(x, y, 0, x, y, size * 3);
      gradient.addColorStop(0, n.color);
      gradient.addColorStop(0.5, n.color + '88');
      gradient.addColorStop(1, 'transparent');

      ctx.fillStyle = gradient;
      ctx.globalAlpha = opacity;
      ctx.beginPath();
      ctx.arc(x, y, size * 3, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  };

  const modes: { id: VisualizationMode; label: string; icon: React.ReactNode }[] = [
    { id: 'falling', label: 'Falling Notes', icon: <Layers className="w-4 h-4" /> },
    { id: 'wave', label: 'Wave', icon: <Waves className="w-4 h-4" /> },
    { id: 'bars', label: 'Bars', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'nebula', label: 'Nebula', icon: <Sparkles className="w-4 h-4" /> },
  ];

  const getNoteY = (note: Note): number => {
    const octave = parseInt(note.slice(-1));
    const noteName = note.replace(/\d/g, '');
    const noteOrder = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
    const noteIndex = noteOrder.indexOf(noteName.replace('#', ''));
    return 10 + (4 - octave) * 35 + noteIndex * 5;
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">Note Visualization</h2>
        <p className="text-neutral-400">See your music come to life</p>
      </div>

      <div className="flex flex-wrap gap-2 justify-center">
        {modes.map(m => (
          <button
            key={m.id}
            onClick={() => setMode(m.id)}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-lg transition
              ${mode === m.id
                ? 'bg-blue-500 text-white'
                : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
              }
            `}
          >
            {m.icon}
            {m.label}
          </button>
        ))}
        <button
          onClick={() => setShowStaff(!showStaff)}
          className={`
            flex items-center gap-2 px-4 py-2 rounded-lg transition
            ${showStaff
              ? 'bg-emerald-500 text-white'
              : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
            }
          `}
        >
          <Eye className="w-4 h-4" />
          Staff
        </button>
      </div>

      <div className="relative bg-gradient-to-b from-neutral-900 to-black rounded-xl overflow-hidden border border-neutral-800">
        <canvas
          ref={canvasRef}
          width={800}
          height={300}
          className="w-full h-64"
        />

        {showStaff && (
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute left-0 right-0 top-1/3 h-32">
              {[0, 1, 2, 3, 4].map(i => (
                <div
                  key={i}
                  className="absolute w-full h-px bg-neutral-700"
                  style={{ top: `${i * 25}%` }}
                />
              ))}
              <div className="absolute left-8 w-12 h-full flex flex-col justify-center text-neutral-600 text-2xl font-bold">
                <span></span>
              </div>
              {staffNotes.map((n, i) => (
                <div
                  key={i}
                  className="absolute w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg"
                  style={{
                    left: `${n.x}px`,
                    top: `${getNoteY(n.note)}px`,
                  }}
                >
                  {n.note.replace(/\d/g, '')}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <Piano
        showLabels={true}
        onNotePlay={handleNotePlay}
      />
    </div>
  );
};
