import React from 'react';
import { Piano } from './Piano';
import {
  BookOpen,
  Music2,
  Eye,
  BarChart3,
  Settings,
  Sparkles,
  Trophy,
  Wand2,
  Library,
  Play,
  Keyboard,
  Star,
} from 'lucide-react';
import type { ViewMode } from '../types';

interface HomePageProps {
  onNavigate: (view: ViewMode) => void;
  stats: {
    notesPlayed: number;
    sessions: number;
    streak: number;
  };
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, stats }) => {
  const features: { id: ViewMode; title: string; description: string; icon: React.ReactNode; gradient: string }[] = [
    {
      id: 'learning',
      title: 'Learn Piano',
      description: 'Structured lessons from basics to advanced',
      icon: <BookOpen className="w-6 h-6" />,
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      id: 'concert',
      title: 'Concert Mode',
      description: 'Perform songs with real-time scoring',
      icon: <Music2 className="w-6 h-6" />,
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      id: 'visualization',
      title: 'Note Visualizer',
      description: 'Watch your music come alive visually',
      icon: <Eye className="w-6 h-6" />,
      gradient: 'from-emerald-500 to-teal-500',
    },
    {
      id: 'improvisation',
      title: 'Improvise',
      description: 'Create your own melodies',
      icon: <Wand2 className="w-6 h-6" />,
      gradient: 'from-amber-500 to-orange-500',
    },
    {
      id: 'library',
      title: 'Melody Library',
      description: 'Browse and learn popular songs',
      icon: <Library className="w-6 h-6" />,
      gradient: 'from-rose-500 to-red-500',
    },
  ];

  const quickStats = [
    { label: 'Notes Played', value: stats.notesPlayed.toLocaleString(), icon: <Keyboard className="w-5 h-5" /> },
    { label: 'Sessions', value: stats.sessions, icon: <Play className="w-5 h-5" /> },
    { label: 'Day Streak', value: stats.streak, icon: <Star className="w-5 h-5" /> },
  ];

  const tools: { id: ViewMode; title: string; icon: React.ReactNode }[] = [
    { id: 'stats', title: 'Statistics', icon: <BarChart3 className="w-5 h-5" /> },
    { id: 'effects', title: 'Effects', icon: <Sparkles className="w-5 h-5" /> },
    { id: 'settings', title: 'Settings', icon: <Settings className="w-5 h-5" /> },
    { id: 'achievements', title: 'Achievements', icon: <Trophy className="w-5 h-5" /> },
  ];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
          Virtual Piano Studio
        </h1>
        <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
          Learn, practice, and perform with our interactive piano experience.
          Use your keyboard or touch to play beautiful music.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4 max-w-xl mx-auto">
        {quickStats.map((stat, i) => (
          <div
            key={i}
            className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4 text-center"
          >
            <div className="flex items-center justify-center gap-2 text-neutral-400 text-sm mb-1">
              {stat.icon}
              {stat.label}
            </div>
            <div className="text-2xl font-bold text-white">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {features.map((feature) => (
          <div
            key={feature.id}
            onClick={() => onNavigate(feature.id)}
            className={`
              relative overflow-hidden cursor-pointer group
              bg-neutral-800/50 border border-neutral-700
              rounded-2xl p-6 transition-all hover:border-neutral-600 hover:shadow-xl
            `}
          >
            <div className={`
              absolute top-0 right-0 w-32 h-32 opacity-10
              bg-gradient-to-br ${feature.gradient}
              blur-2xl group-hover:opacity-20 transition
            `} />
            <div className={`
              w-14 h-14 rounded-xl mb-4 flex items-center justify-center
              bg-gradient-to-br ${feature.gradient} text-white
            `}>
              {feature.icon}
            </div>
            <h3 className="text-xl font-semibold text-white mb-1">{feature.title}</h3>
            <p className="text-neutral-400">{feature.description}</p>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-neutral-800/50 to-neutral-900/50 border border-neutral-700 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Quick Actions</h3>
        </div>
        <div className="flex flex-wrap gap-3">
          {tools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => onNavigate(tool.id)}
              className="flex items-center gap-2 px-4 py-2 bg-neutral-900 text-neutral-300 rounded-xl hover:bg-neutral-800 hover:text-white transition"
            >
              {tool.icon}
              {tool.title}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white">Start Playing</h3>
        <Piano showLabels={true} />
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-red-500/10 to-red-600/5 border border-red-500/20 rounded-xl p-6 text-center">
          <Play className="w-10 h-10 text-red-400 mx-auto mb-3" />
          <div className="text-lg font-semibold text-white mb-1">Quick Play</div>
          <p className="text-sm text-neutral-400">Jump straight into playing</p>
        </div>
        <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/5 border border-blue-500/20 rounded-xl p-6 text-center">
          <BookOpen className="w-10 h-10 text-blue-400 mx-auto mb-3" />
          <div className="text-lg font-semibold text-white mb-1">Practice Mode</div>
          <p className="text-sm text-neutral-400">Learn at your own pace</p>
        </div>
        <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/5 border border-purple-500/20 rounded-xl p-6 text-center">
          <Wand2 className="w-10 h-10 text-purple-400 mx-auto mb-3" />
          <div className="text-lg font-semibold text-white mb-1">Creative Mode</div>
          <p className="text-sm text-neutral-400">Express yourself freely</p>
        </div>
      </div>
    </div>
  );
};
