import React, { useState, useCallback } from 'react';
import { Piano } from './Piano';
import { pianoAudio } from '../lib/audio';
import { Sliders, Waves, Timer, Sparkles, Volume2, RotateCcw, Music, Zap, Palette, CircleDot } from 'lucide-react';
import type { EffectSettings, Note } from '../types';

interface EffectsPanelProps {
  settings: EffectSettings;
  onSettingsChange: (settings: EffectSettings) => void;
}

export const EffectsPanel: React.FC<EffectsPanelProps> = ({ settings, onSettingsChange }) => {
  const [selectedPreset, setSelectedPreset] = useState<string>('grand');
  const [activeEffect, setActiveEffect] = useState<keyof EffectSettings | null>(null);

  const updateEffect = (effect: keyof EffectSettings, value: number) => {
    onSettingsChange({ ...settings, [effect]: value });
    pianoAudio.setEffect(effect, value);
  };

  const resetEffects = () => {
    const defaults = { reverb: 0.3, chorus: 0, delay: 0, tremolo: 0 };
    onSettingsChange(defaults);
  };

  const presets = [
    { id: 'grand', name: 'Grand Piano', effects: { reverb: 0.4, chorus: 0, delay: 0, tremolo: 0 } },
    { id: 'ethereal', name: 'Ethereal', effects: { reverb: 0.5, chorus: 0.3, delay: 0.2, tremolo: 0 } },
    { id: 'concert', name: 'Concert Hall', effects: { reverb: 0.7, chorus: 0.2, delay: 0.3, tremolo: 0 } },
    { id: 'intimate', name: 'Intimate', effects: { reverb: 0.1, chorus: 0, delay: 0, tremolo: 0 } },
    { id: 'synth', name: 'Synth', effects: { reverb: 0.6, chorus: 0.4, delay: 0.1, tremolo: 0.2 } },
    { id: 'lofi', name: 'Lo-Fi', effects: { reverb: 0.3, chorus: 0, delay: 0.5, tremolo: 0.1 } },
    { id: 'ambient', name: 'Ambient', effects: { reverb: 0.8, chorus: 0.5, delay: 0.4, tremolo: 0 } },
  ];

  const applyPreset = (preset: typeof presets[0]) => {
    setSelectedPreset(preset.id);
    onSettingsChange(preset.effects);
    Object.entries(preset.effects).forEach(([key, value]) => {
      pianoAudio.setEffect(key as keyof EffectSettings, value);
    });
  };

  const effects: { id: keyof EffectSettings; label: string; icon: React.ReactNode; description: string; color: string }[] = [
    { id: 'reverb', label: 'Reverb', icon: <Waves className="w-5 h-5" />, description: 'Hall-like echo effect', color: 'from-blue-500 to-blue-600' },
    { id: 'chorus', label: 'Chorus', icon: <Music className="w-5 h-5" />, description: 'Thickened sound layer', color: 'from-emerald-500 to-emerald-600' },
    { id: 'delay', label: 'Delay', icon: <Timer className="w-5 h-5" />, description: 'Echoing repeat', color: 'from-amber-500 to-amber-600' },
    { id: 'tremolo', label: 'Tremolo', icon: <Sparkles className="w-5 h-5" />, description: 'Volume modulation', color: 'from-rose-500 to-rose-600' },
  ];

  const handleNotePlay = useCallback((note: Note) => {
    pianoAudio.init();
  }, []);

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">Effects Panel</h2>
        <p className="text-neutral-400">Shape your sound with audio effects</p>
      </div>

      <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Palette className="w-5 h-5 text-purple-400" />
            <h3 className="text-lg font-semibold text-white">Presets</h3>
          </div>
          <button
            onClick={resetEffects}
            className="flex items-center gap-1 px-3 py-1 bg-neutral-800 text-neutral-400 rounded text-sm hover:bg-neutral-700 transition"
          >
            <RotateCcw className="w-3 h-3" />
            Reset All
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {presets.map(preset => (
            <div
              key={preset.id}
              onClick={() => applyPreset(preset)}
              className={`
                p-3 rounded-lg border cursor-pointer text-center transition
                ${selectedPreset === preset.id
                  ? 'bg-purple-500/20 border-purple-500/50'
                  : 'bg-neutral-900 border-neutral-800 hover:border-neutral-700'
                }
              `}
            >
              <div className="text-sm font-medium text-white">{preset.name}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {effects.map(effect => (
          <div
            key={effect.id}
            onMouseEnter={() => setActiveEffect(effect.id)}
            onMouseLeave={() => setActiveEffect(null)}
            className={`
              bg-neutral-800/50 border rounded-xl p-6 transition cursor-pointer
              ${activeEffect === effect.id
                ? 'border-white/20'
                : 'border-neutral-700 hover:border-neutral-600'
              }
            `}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${effect.color} flex items-center justify-center`}>
                <div className="text-white">{effect.icon}</div>
              </div>
              <div>
                <div className="font-semibold text-white">{effect.label}</div>
                <div className="text-sm text-neutral-400">{effect.description}</div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <input
                type="range"
                min={0}
                max={100}
                value={settings[effect.id] * 100}
                onChange={(e) => updateEffect(effect.id, parseInt(e.target.value) / 100)}
                className="flex-1 h-2 rounded-full appearance-none bg-neutral-700 cursor-pointer
                  [&::-webkit-slider-thumb]:appearance-none
                  [&::-webkit-slider-thumb]:w-4
                  [&::-webkit-slider-thumb]:h-4
                  [&::-webkit-slider-thumb]:rounded-full
                  [&::-webkit-slider-thumb]:bg-white"
              />
              <span className="w-12 text-right text-white font-mono text-lg">
                {Math.round(settings[effect.id] * 100)}%
              </span>
            </div>

            <div className="mt-4 h-16 relative overflow-hidden rounded-lg bg-neutral-900">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className={`
                  w-${20 + settings[effect.id] * 80}% h-2 bg-gradient-to-r ${effect.color}
                  rounded-full transition-all
                `} style={{ width: `${20 + settings[effect.id] * 60}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-neutral-800/50 to-neutral-900/50 border border-neutral-700 rounded-xl p-6">
        <div className="flex items-center gap-2 mb-6">
          <Volume2 className="w-5 h-5 text-cyan-400" />
          <h3 className="text-lg font-semibold text-white">Output Monitor</h3>
        </div>

        <div className="grid grid-cols-7 gap-2 h-24">
          {['C', 'D', 'E', 'F', 'G', 'A', 'B'].map((note, i) => {
            const isActive = activeEffect !== null;
            const height = isActive && settings[activeEffect] > 0.1 ? 30 + Math.random() * 60 : 20;
            return (
              <div key={note} className="flex flex-col items-center justify-end h-full">
                <div
                  className={`
                    w-full rounded-t transition-all
                    ${height > 50
                      ? 'bg-gradient-to-t from-cyan-500 to-cyan-400'
                      : 'bg-neutral-700'
                    }
                  `}
                  style={{ height: `${height}%` }}
                />
                <div className="text-xs text-neutral-500 mt-1">{note}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/30 rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <Zap className="w-5 h-5 text-amber-400" />
          <h3 className="text-lg font-semibold text-white">Quick Tips</h3>
        </div>
        <ul className="space-y-2 text-neutral-300 text-sm">
          <li className="flex items-center gap-2">
            <CircleDot className="w-4 h-4 text-purple-400" />
            High reverb creates a spacious, concert-hall feel
          </li>
          <li className="flex items-center gap-2">
            <CircleDot className="w-4 h-4 text-emerald-400" />
            Chorus adds richness and depth to your sound
          </li>
          <li className="flex items-center gap-2">
            <CircleDot className="w-4 h-4 text-amber-400" />
            Try the "Ethereal" preset for ambient pieces
          </li>
          <li className="flex items-center gap-2">
            <CircleDot className="w-4 h-4 text-rose-400" />
            Combine delay and reverb for dreamy effects
          </li>
        </ul>
      </div>

      <Piano
        showLabels={true}
        onNotePlay={handleNotePlay}
      />
    </div>
  );
};
