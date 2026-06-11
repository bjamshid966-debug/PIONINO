import React, { useState } from 'react';
import { Trophy, Star, Flame, Target, Music, Clock, Award, Zap, Medal, Crown, Lock, CheckCircle2 } from 'lucide-react';
import type { Achievement } from '../types';

const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first-note',
    title: 'First Note',
    description: 'Play your first note on the piano',
    icon: 'Music',
    unlocked: true,
    unlockedAt: new Date(),
    progress: 1,
    target: 1,
  },
  {
    id: 'hundred-notes',
    title: 'Getting Started',
    description: 'Play 100 notes total',
    icon: 'Star',
    unlocked: true,
    unlockedAt: new Date(),
    progress: 100,
    target: 100,
  },
  {
    id: 'thousand-notes',
    title: 'Pianist',
    description: 'Play 1,000 notes total',
    icon: 'Target',
    unlocked: true,
    progress: 1000,
    target: 1000,
  },
  {
    id: 'five-thousand',
    title: 'Dedicated',
    description: 'Play 5,000 notes total',
    icon: 'Trophy',
    unlocked: false,
    progress: 4250,
    target: 5000,
  },
  {
    id: 'ten-thousand',
    title: 'Master',
    description: 'Play 10,000 notes total',
    icon: 'Crown',
    unlocked: false,
    progress: 4250,
    target: 10000,
  },
  {
    id: 'seven-day-streak',
    title: 'Consistent',
    description: 'Practice for 7 days in a row',
    icon: 'Flame',
    unlocked: true,
    progress: 7,
    target: 7,
  },
  {
    id: 'thirty-day-streak',
    title: 'Dedicated',
    description: 'Practice for 30 days in a row',
    icon: 'Flame',
    unlocked: false,
    progress: 12,
    target: 30,
  },
  {
    id: 'first-melody',
    title: 'Songbird',
    description: 'Complete your first melody',
    icon: 'Music',
    unlocked: true,
    progress: 1,
    target: 1,
  },
  {
    id: 'ten-melodies',
    title: 'Melodist',
    description: 'Complete 10 different melodies',
    icon: 'Award',
    unlocked: false,
    progress: 3,
    target: 10,
  },
  {
    id: 'accuracy-ninety',
    title: 'Precise',
    description: 'Achieve 90% accuracy in any song',
    icon: 'Target',
    unlocked: true,
    progress: 92,
    target: 90,
  },
  {
    id: 'perfect-song',
    title: 'Perfectionist',
    description: 'Complete a song with 100% accuracy',
    icon: 'Star',
    unlocked: false,
    progress: 98,
    target: 100,
  },
  {
    id: 'one-hour',
    title: 'Session',
    description: 'Practice for 1 hour in one session',
    icon: 'Clock',
    unlocked: true,
    progress: 60,
    target: 60,
  },
  {
    id: 'five-hours',
    title: 'Marathon',
    description: 'Practice for 5 hours total',
    icon: 'Clock',
    unlocked: true,
    progress: 320,
    target: 300,
  },
  {
    id: 'all-scales',
    title: 'Scale Master',
    description: 'Learn all major scales',
    icon: 'Zap',
    unlocked: false,
    progress: 2,
    target: 12,
  },
  {
    id: 'all-chords',
    title: 'Chord Master',
    description: 'Learn all basic chords',
    icon: 'Medal',
    unlocked: false,
    progress: 4,
    target: 12,
  },
  {
    id: 'concert-hero',
    title: 'Concert Hero',
    description: 'Complete 5 songs in concert mode',
    icon: 'Trophy',
    unlocked: false,
    progress: 2,
    target: 5,
  },
];

const ICON_MAP: Record<string, React.ReactNode> = {
  Music: <Music className="w-6 h-6" />,
  Star: <Star className="w-6 h-6" />,
  Target: <Target className="w-6 h-6" />,
  Trophy: <Trophy className="w-6 h-6" />,
  Crown: <Crown className="w-6 h-6" />,
  Flame: <Flame className="w-6 h-6" />,
  Award: <Award className="w-6 h-6" />,
  Clock: <Clock className="w-6 h-6" />,
  Zap: <Zap className="w-6 h-6" />,
  Medal: <Medal className="w-6 h-6" />,
};

type Category = 'all' | 'unlocked' | 'locked' | 'progress';

export const Achievements: React.FC = () => {
  const [category, setCategory] = useState<Category>('all');
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);

  const totalUnlocked = ACHIEVEMENTS.filter(a => a.unlocked).length;
  const totalPoints = ACHIEVEMENTS.length;

  const getFilteredAchievements = () => {
    switch (category) {
      case 'unlocked':
        return ACHIEVEMENTS.filter(a => a.unlocked);
      case 'locked':
        return ACHIEVEMENTS.filter(a => !a.unlocked);
      case 'progress':
        return ACHIEVEMENTS.filter(a => !a.unlocked && a.progress > 0);
      default:
        return ACHIEVEMENTS;
    }
  };

  const filteredAchievements = getFilteredAchievements();

  const getRarityColor = (id: string) => {
    if (id.includes('ten-thousand') || id.includes('thirty')) {
      return 'from-amber-500 to-rose-500';
    } else if (id.includes('thousand') || id.includes('five')) {
      return 'from-purple-500 to-blue-500';
    } else {
      return 'from-blue-500 to-cyan-500';
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">Achievements</h2>
        <p className="text-neutral-400">Track your milestones and progress</p>
      </div>

      <div className="bg-gradient-to-r from-amber-500/20 to-rose-500/10 border border-amber-500/30 rounded-xl p-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Trophy className="w-8 h-8 text-amber-400" />
          <span className="text-4xl font-bold text-white">{totalUnlocked}</span>
          <span className="text-2xl text-neutral-400">/ {totalPoints}</span>
        </div>
        <div className="text-neutral-300 mb-4">Achievements Unlocked</div>
        <div className="w-full h-3 bg-neutral-900 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-amber-400 to-rose-400 transition-all"
            style={{ width: `${(totalUnlocked / totalPoints) * 100}%` }}
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 justify-center">
        {[
          { id: 'all' as Category, label: 'All', count: ACHIEVEMENTS.length },
          { id: 'unlocked' as Category, label: 'Unlocked', count: totalUnlocked },
          { id: 'locked' as Category, label: 'Locked', count: ACHIEVEMENTS.length - totalUnlocked },
          { id: 'progress' as Category, label: 'In Progress', count: ACHIEVEMENTS.filter(a => !a.unlocked && a.progress > 0).length },
        ].map(c => (
          <button
            key={c.id}
            onClick={() => setCategory(c.id)}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition
              ${category === c.id
                ? 'bg-amber-500 text-white'
                : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
              }
            `}
          >
            {c.label}
            <span className={`
              px-1.5 py-0.5 rounded text-xs
              ${category === c.id ? 'bg-amber-400/30' : 'bg-neutral-700'}
            `}>
              {c.count}
            </span>
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAchievements.map(achievement => (
          <div
            key={achievement.id}
            onClick={() => setSelectedAchievement(achievement)}
            className={`
              relative bg-neutral-800/50 border rounded-xl p-6 cursor-pointer transition
              ${achievement.unlocked
                ? 'border-amber-500/30 hover:border-amber-500/50'
                : 'border-neutral-700 hover:border-neutral-600'
              }
            `}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`
                w-14 h-14 rounded-xl flex items-center justify-center
                ${achievement.unlocked
                  ? `bg-gradient-to-br ${getRarityColor(achievement.id)}`
                  : 'bg-neutral-900'
                }
              `}>
                {achievement.unlocked ? (
                  ICON_MAP[achievement.icon] || <Star className="w-6 h-6" />
                ) : (
                  <Lock className="w-6 h-6 text-neutral-600" />
                )}
              </div>
              {achievement.unlocked ? (
                <CheckCircle2 className="w-6 h-6 text-emerald-400" />
              ) : (
                <span className="text-xs text-neutral-500">
                  {Math.round((achievement.progress / achievement.target) * 100)}%
                </span>
              )}
            </div>

            <h3 className={`font-semibold mb-1 ${achievement.unlocked ? 'text-white' : 'text-neutral-400'}`}>
              {achievement.title}
            </h3>
            <p className="text-sm text-neutral-500 mb-4">{achievement.description}</p>

            {!achievement.unlocked && (
              <div className="w-full h-1.5 bg-neutral-900 rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${getRarityColor(achievement.id)}`}
                  style={{ width: `${Math.min(100, (achievement.progress / achievement.target) * 100)}%` }}
                />
              </div>
            )}

            {achievement.unlocked && achievement.unlockedAt && (
              <div className="text-xs text-neutral-500 mt-2">
                Unlocked {achievement.unlockedAt.toLocaleDateString()}
              </div>
            )}
          </div>
        ))}
      </div>

      {selectedAchievement && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedAchievement(null)}
        >
          <div
            className="bg-neutral-900 rounded-2xl p-8 max-w-md w-full border border-neutral-700"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center mb-6">
              <div className={`
                w-24 h-24 rounded-2xl mx-auto mb-4 flex items-center justify-center
                ${selectedAchievement.unlocked
                  ? `bg-gradient-to-br ${getRarityColor(selectedAchievement.id)}`
                  : 'bg-neutral-800'
                }
              `}>
                {selectedAchievement.unlocked ? (
                  ICON_MAP[selectedAchievement.icon] || <Star className="w-10 h-10" />
                ) : (
                  <Lock className="w-10 h-10 text-neutral-600" />
                )}
              </div>

              <h3 className="text-2xl font-bold text-white mb-2">{selectedAchievement.title}</h3>
              <p className="text-neutral-400">{selectedAchievement.description}</p>
            </div>

            <div className="bg-neutral-800 rounded-xl p-4 mb-6">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-neutral-400">Progress</span>
                <span className="text-white">
                  {selectedAchievement.progress} / {selectedAchievement.target}
                </span>
              </div>
              <div className="w-full h-2 bg-neutral-900 rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${getRarityColor(selectedAchievement.id)}`}
                  style={{ width: `${Math.min(100, (selectedAchievement.progress / selectedAchievement.target) * 100)}%` }}
                />
              </div>
            </div>

            {selectedAchievement.unlocked ? (
              <div className="text-center text-emerald-400 text-sm">
                <CheckCircle2 className="w-5 h-5 inline-block mr-1" />
                Achievement Unlocked!
              </div>
            ) : (
              <div className="text-center text-neutral-400 text-sm">
                Keep practicing to unlock this achievement
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
