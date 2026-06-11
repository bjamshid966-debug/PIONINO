import React, { useState } from 'react';
import { KEY_MAPPINGS, NOTE_FREQUENCIES } from '../lib/audio';
import type { KeyboardSettings as KeyboardSettingsType, Note } from '../types';
import { Settings, Key, Volume2, Layout, Tag, RotateCcw, Save, HelpCircle } from 'lucide-react';

type LayoutType = 'default' | 'compact' | 'full';

interface Props {
  settings: KeyboardSettingsType;
  onSettingsChange: (settings: KeyboardSettingsType) => void;
}

export const KeyboardSettings: React.FC<Props> = ({ settings, onSettingsChange }) => {
  const [showBindings, setShowBindings] = useState(false);
  const [rebindingKey, setRebindingKey] = useState<string | null>(null);
  const [tempBindings, setTempBindings] = useState<Record<string, string>>(settings.keyBindings);

  const updateSetting = <K extends keyof KeyboardSettingsType>(key: K, value: KeyboardSettingsType[K]) => {
    onSettingsChange({ ...settings, [key]: value });
  };

  const startRebind = (note: Note) => {
    setRebindingKey(note);
  };

  const handleRebindKeyDown = (e: React.KeyboardEvent) => {
    if (!rebindingKey) return;

    e.stopPropagation();
    const key = e.key.toLowerCase();
    if (key.length === 1 && /[a-z]/.test(key)) {
      const existingNote = Object.entries(tempBindings).find(([, n]) => n === tempBindings[key]);
      if (existingNote && existingNote[0] !== key) {
        setTempBindings(prev => {
          const next = { ...prev };
          delete next[existingNote[0]];
          next[key] = settings.keyBindings[key] || '';
          delete next[key];
          return next;
        });
      }
    }
    setRebindingKey(null);
  };

  const saveBindings = () => {
    updateSetting('keyBindings', tempBindings);
  };

  const resetBindings = () => {
    setTempBindings(KEY_MAPPINGS);
    updateSetting('keyBindings', KEY_MAPPINGS);
  };

  const presets: { id: LayoutType; name: string; description: string; keys: string[] }[] = [
    {
      id: 'default',
      name: 'Standard',
      description: 'Two octaves with common shortcuts',
      keys: ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';'],
    },
    {
      id: 'compact',
      name: 'Compact',
      description: 'Single octave for small keyboards',
      keys: ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K'],
    },
    {
      id: 'full',
      name: 'Full Range',
      description: 'Three octaves for extended range',
      keys: ['Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/'],
    },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">Keyboard Settings</h2>
        <p className="text-neutral-400">Customize your piano controls</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <Volume2 className="w-5 h-5 text-blue-400" />
            <h3 className="text-lg font-semibold text-white">Octave Control</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-neutral-400 mb-2">
                Current Octave: {settings.octave}
              </label>
              <input
                type="range"
                min={1}
                max={6}
                value={settings.octave}
                onChange={(e) => updateSetting('octave', parseInt(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-neutral-500 mt-1">
                <span>C1</span>
                <span>C6</span>
              </div>
            </div>
            <div>
              <label className="block text-sm text-neutral-400 mb-2">
                Velocity: {Math.round(settings.velocity * 100)}%
              </label>
              <input
                type="range"
                min={0}
                max={100}
                value={settings.velocity * 100}
                onChange={(e) => updateSetting('velocity', parseInt(e.target.value) / 100)}
                className="w-full"
              />
            </div>
          </div>
        </div>

        <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <Layout className="w-5 h-5 text-emerald-400" />
            <h3 className="text-lg font-semibold text-white">Layout Preset</h3>
          </div>
          <div className="space-y-3">
            {presets.map(preset => (
              <div
                key={preset.id}
                onClick={() => updateSetting('layout', preset.id)}
                className={`
                  p-4 rounded-lg cursor-pointer border transitions
                  ${settings.layout === preset.id
                    ? 'bg-emerald-500/20 border-emerald-500/50'
                    : 'bg-neutral-900 border-neutral-800 hover:border-neutral-700'
                  }
                `}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-white">{preset.name}</span>
                  <span className="text-xs text-neutral-500">{preset.keys.length} keys</span>
                </div>
                <p className="text-sm text-neutral-400">{preset.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Tag className="w-5 h-5 text-amber-400" />
            <h3 className="text-lg font-semibold text-white">Display Options</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowBindings(!showBindings)}
              className={`
                px-3 py-1 rounded text-sm transition
                ${showBindings ? 'bg-amber-500 text-white' : 'bg-neutral-800 text-neutral-400'}
              `}
            >
              Show Key Bindings
            </button>
            <button
              onClick={resetBindings}
              className="flex items-center gap-1 px-3 py-1 bg-neutral-800 text-neutral-400 rounded text-sm hover:bg-neutral-700 transition"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          </div>
        </div>
        <div className="space-y-4">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.showLabels}
              onChange={(e) => updateSetting('showLabels', e.target.checked)}
              className="w-5 h-5 rounded"
            />
            <span className="text-neutral-200">Show note labels on keys</span>
          </label>
        </div>
      </div>

      {showBindings && (
        <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Key className="w-5 h-5 text-rose-400" />
              <h3 className="text-lg font-semibold text-white">Key Bindings</h3>
            </div>
            <div className="flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-neutral-500" />
              <span className="text-sm text-neutral-500">Click a note to rebind</span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
            {Object.keys(NOTE_FREQUENCIES).map(note => {
              const entry = Object.entries(tempBindings).find(([, n]) => n === note);
              const bindingKey = entry ? entry[0].toUpperCase() : '';
              const isRebinding = rebindingKey === note;

              return (
                <div
                  key={note}
                  className={`
                    flex items-center justify-between p-3 rounded-lg border transition
                    ${isRebinding
                      ? 'bg-blue-500/20 border-blue-500'
                      : 'bg-neutral-900 border-neutral-800 hover:border-neutral-700'
                    }
                  `}
                  onClick={() => startRebind(note)}
                  onKeyDown={handleRebindKeyDown}
                  tabIndex={0}
                >
                  <div>
                    <div className="font-mono text-white">{note.replace(/\d/g, '')}</div>
                    <div className="text-xs text-neutral-500">{note.slice(-1)}</div>
                  </div>
                  <div className={`
                    px-2 py-1 rounded text-xs font-mono
                    ${isRebinding ? 'bg-blue-500 text-white' : 'bg-neutral-800 text-neutral-400'}
                  `}>
                    {isRebinding ? 'Press key...' : bindingKey || '-'}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-end mt-6 gap-2">
            <button
              onClick={resetBindings}
              className="px-4 py-2 bg-neutral-800 text-neutral-400 rounded-xl hover:bg-neutral-700 transition"
            >
              Reset to Default
            </button>
            <button
              onClick={saveBindings}
              className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition"
            >
              <Save className="w-4 h-4" />
              Save Changes
            </button>
          </div>
        </div>
      )}

      <div className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/30 rounded-xl p-6 text-center">
        <div className="text-lg font-semibold text-white mb-2">Quick Reference</div>
        <div className="flex flex-wrap justify-center gap-3">
          <div className="text-sm text-neutral-300">
            <span className="font-mono bg-neutral-800 px-1 rounded">A-L</span> Main octave
          </div>
          <div className="text-sm text-neutral-300">
            <span className="font-mono bg-neutral-800 px-1 rounded">W,E,T,Y,U,O,P</span> Black keys
          </div>
          <div className="text-sm text-neutral-300">
            <span className="font-mono bg-neutral-800 px-1 rounded">Z-M</span> Lower octave
          </div>
          <div className="text-sm text-neutral-300">
            <span className="font-mono bg-neutral-800 px-1 rounded">1-7</span> Octave switch
          </div>
        </div>
      </div>
    </div>
  );
};
