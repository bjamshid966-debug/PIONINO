import React, { useState, useMemo } from 'react';
import {
  Home,
  BookOpen,
  Music2,
  Eye,
  BarChart3,
  Settings,
  Sparkles,
  Trophy,
  Wand2,
  Library,
  Volume2,
  Menu,
  X,
  Piano as PianoIcon,
} from 'lucide-react';
import { HomePage } from './components/HomePage';
import { LearningSystem } from './components/LearningSystem';
import { ConcertMode } from './components/ConcertMode';
import { NoteVisualization } from './components/NoteVisualization';
import { StatisticsScreen } from './components/StatisticsScreen';
import { KeyboardSettings } from './components/KeyboardSettings';
import { EffectsPanel } from './components/EffectsPanel';
import { Achievements } from './components/Achievements';
import { ImprovisationMode } from './components/ImprovisationMode';
import { MelodyLibrary } from './components/MelodyLibrary';
import { Piano } from './components/Piano';
import type { ViewMode, EffectSettings, KeyboardSettings as KeyboardSettingsType } from './types';
import { pianoAudio } from './lib/audio';

const NAV_ITEMS: { id: ViewMode; label: string; icon: React.ReactNode }[] = [
  { id: 'home', label: 'Home', icon: <Home className="w-5 h-5" /> },
  { id: 'learning', label: 'Learn', icon: <BookOpen className="w-5 h-5" /> },
  { id: 'concert', label: 'Concert', icon: <Music2 className="w-5 h-5" /> },
  { id: 'visualization', label: 'Visual', icon: <Eye className="w-5 h-5" /> },
  { id: 'improvisation', label: 'Improvise', icon: <Wand2 className="w-5 h-5" /> },
  { id: 'library', label: 'Library', icon: <Library className="w-5 h-5" /> },
  { id: 'stats', label: 'Stats', icon: <BarChart3 className="w-5 h-5" /> },
  { id: 'effects', label: 'Effects', icon: <Sparkles className="w-5 h-5" /> },
  { id: 'settings', label: 'Settings', icon: <Settings className="w-5 h-5" /> },
  { id: 'achievements', label: 'Badges', icon: <Trophy className="w-5 h-5" /> },
];

function App() {
  const [currentView, setCurrentView] = useState<ViewMode>('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileShowPiano, setMobileShowPiano] = useState(false);
  const [volume, setVolume] = useState(50);

  const [effectSettings, setEffectSettings] = useState<EffectSettings>({
    reverb: 0.3,
    chorus: 0,
    delay: 0,
    tremolo: 0,
  });

  const [keyboardSettings, setKeyboardSettings] = useState<KeyboardSettingsType>({
    octave: 4,
    velocity: 0.8,
    layout: 'default',
    showLabels: true,
    keyBindings: {},
  });

  const stats = useMemo(() => ({
    notesPlayed: 15420,
    sessions: 87,
    streak: 12,
  }), []);

  const handleNavigate = (view: ViewMode) => {
    setCurrentView(view);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleVolumeChange = (value: number) => {
    setVolume(value);
    pianoAudio.setVolume(value / 100);
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} stats={stats} />;
      case 'learning':
        return <LearningSystem />;
      case 'concert':
        return <ConcertMode />;
      case 'visualization':
        return <NoteVisualization />;
      case 'stats':
        return <StatisticsScreen />;
      case 'settings':
        return (
          <KeyboardSettings
            settings={keyboardSettings}
            onSettingsChange={setKeyboardSettings}
          />
        );
      case 'effects':
        return (
          <EffectsPanel
            settings={effectSettings}
            onSettingsChange={setEffectSettings}
          />
        );
      case 'achievements':
        return <Achievements />;
      case 'improvisation':
        return <ImprovisationMode />;
      case 'library':
        return <MelodyLibrary />;
      default:
        return <HomePage onNavigate={handleNavigate} stats={stats} />;
    }
  };

  const showPianoOnPage = !['home', 'learning', 'concert', 'visualization', 'improvisation', 'effects'].includes(currentView);

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950">
      <header className="sticky top-0 z-50 bg-neutral-950/95 backdrop-blur-sm border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleNavigate('home')}
                className="flex items-center gap-2"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                  <PianoIcon className="w-6 h-6 text-white" />
                </div>
                <span className="hidden md:inline text-xl font-bold text-white">
                  Piano Studio
                </span>
              </button>
            </div>

            <nav className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.slice(0, 7).map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`
                    flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition
                    ${currentView === item.id
                      ? 'bg-blue-500/20 text-blue-400'
                      : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
                    }
                  `}
                >
                  {item.icon}
                  <span className="hidden xl:inline">{item.label}</span>
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <div className="hidden md:flex items-center gap-2 mr-2">
                <Volume2 className="w-4 h-4 text-neutral-500" />
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={volume}
                  onChange={(e) => handleVolumeChange(parseInt(e.target.value))}
                  className="w-20 h-1.5 rounded-full appearance-none bg-neutral-700 cursor-pointer
                    [&::-webkit-slider-thumb]:appearance-none
                    [&::-webkit-slider-thumb]:w-3
                    [&::-webkit-slider-thumb]:h-3
                    [&::-webkit-slider-thumb]:rounded-full
                    [&::-webkit-slider-thumb]:bg-white"
                />
              </div>

              {NAV_ITEMS.slice(7).map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`
                    p-2 rounded-lg transition
                    ${currentView === item.id
                      ? 'bg-blue-500/20 text-blue-400'
                      : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
                    }
                  `}
                >
                  {item.icon}
                </button>
              ))}

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-neutral-400 hover:text-white"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden bg-neutral-900 border-t border-neutral-800">
            <nav className="max-w-7xl mx-auto px-4 py-4 grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg transition
                    ${currentView === item.id
                      ? 'bg-blue-500/20 text-blue-400'
                      : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
                    }
                  `}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {renderView()}

        {showPianoOnPage && (
          <div className="mt-8">
            <Piano showLabels={keyboardSettings.showLabels} />
          </div>
        )}
      </main>

      <footer className="border-t border-neutral-800 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <PianoIcon className="w-5 h-5 text-blue-400" />
              <span className="text-neutral-500 text-sm">
                Virtual Piano Studio
              </span>
            </div>
            <div className="flex items-center gap-4 text-neutral-500 text-sm">
              <span>Use keyboard keys A-L to play</span>
              <span className="hidden md:inline">|</span>
              <span className="hidden md:inline">W, E, T, Y, U, O, P for black keys</span>
            </div>
          </div>
        </div>
      </footer>

      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-neutral-900/95 backdrop-blur-sm border-t border-neutral-800 p-2 z-40">
        <div className="flex items-center justify-around">
          {['home', 'learning', 'concert', 'improvisation', 'library'].map((view) => {
            const item = NAV_ITEMS.find(n => n.id === view);
            if (!item) return null;
            return (
              <button
                key={view}
                onClick={() => handleNavigate(view as ViewMode)}
                className={`
                  flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition
                  ${currentView === view
                    ? 'text-blue-400'
                    : 'text-neutral-500 hover:text-white'
                  }
                `}
              >
                {item.icon}
                <span className="text-xs">{item.label}</span>
              </button>
            );
          })}
          <button
            onClick={() => setMobileShowPiano(!mobileShowPiano)}
            className="flex flex-col items-center gap-1 px-3 py-2 text-blue-400"
          >
            <PianoIcon className="w-5 h-5" />
            <span className="text-xs">Piano</span>
          </button>
        </div>
      </div>

      {mobileShowPiano && (
        <div
          className="fixed inset-0 bg-black/90 z-50 lg:hidden flex flex-col"
          onClick={() => setMobileShowPiano(false)}
        >
          <div className="flex justify-end p-4">
            <button
              onClick={() => setMobileShowPiano(false)}
              className="p-2 text-neutral-400 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="flex-1 flex items-center justify-center px-2" onClick={(e) => e.stopPropagation()}>
            <Piano showLabels={true} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
