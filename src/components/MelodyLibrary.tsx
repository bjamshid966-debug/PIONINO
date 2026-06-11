import React, { useState } from 'react';
import { Music, Play, Heart, Search, Filter, Clock, Star, ChevronRight, BookOpen } from 'lucide-react';
import type { Melody } from '../types';

type Category = 'classical' | 'pop' | 'traditional' | 'movie' | 'jazz';
type SortBy = 'popular' | 'newest' | 'easiest' | 'hardest';

const MELODIES: Melody[] = [
  {
    id: 'fuer-elise',
    name: 'Für Elise',
    artist: 'Beethoven',
    difficulty: 'intermediate',
    notes: [
      { note: 'E5', duration: 0.5, timestamp: 0 },
      { note: 'D#5', duration: 0.5, timestamp: 500 },
      { note: 'E5', duration: 0.5, timestamp: 1000 },
      { note: 'D#5', duration: 0.5, timestamp: 1500 },
    ],
    category: 'classical',
    tempo: 120,
  },
  {
    id: 'twinkle',
    name: 'Twinkle Twinkle Little Star',
    artist: 'Traditional',
    difficulty: 'beginner',
    notes: [
      { note: 'C4', duration: 0.5, timestamp: 0 },
      { note: 'C4', duration: 0.5, timestamp: 500 },
      { note: 'G4', duration: 0.5, timestamp: 1000 },
      { note: 'G4', duration: 0.5, timestamp: 1500 },
      { note: 'A4', duration: 0.5, timestamp: 2000 },
      { note: 'A4', duration: 0.5, timestamp: 2500 },
      { note: 'G4', duration: 1, timestamp: 3000 },
    ],
    category: 'traditional',
    tempo: 100,
  },
  {
    id: 'ode-to-joy',
    name: 'Ode to Joy',
    artist: 'Beethoven',
    difficulty: 'beginner',
    notes: [
      { note: 'E4', duration: 0.5, timestamp: 0 },
      { note: 'E4', duration: 0.5, timestamp: 500 },
      { note: 'F4', duration: 0.5, timestamp: 1000 },
      { note: 'G4', duration: 0.5, timestamp: 1500 },
    ],
    category: 'classical',
    tempo: 110,
  },
  {
    id: 'canon-in-d',
    name: 'Canon in D',
    artist: 'Pachelbel',
    difficulty: 'advanced',
    notes: [
      { note: 'C5', duration: 0.5, timestamp: 0 },
      { note: 'B4', duration: 0.5, timestamp: 500 },
      { note: 'A4', duration: 0.5, timestamp: 1000 },
      { note: 'G4', duration: 0.5, timestamp: 1500 },
    ],
    category: 'classical',
    tempo: 80,
  },
  {
    id: 'moonlight-sonata',
    name: 'Moonlight Sonata (Intro)',
    artist: 'Beethoven',
    difficulty: 'advanced',
    notes: [
      { note: 'G#3', duration: 1, timestamp: 0 },
      { note: 'C#4', duration: 1, timestamp: 0 },
      { note: 'E4', duration: 1, timestamp: 0 },
    ],
    category: 'classical',
    tempo: 60,
  },
  {
    id: 'all-of-me',
    name: 'All of Me (Intro)',
    artist: 'John Legend',
    difficulty: 'intermediate',
    notes: [
      { note: 'E4', duration: 0.5, timestamp: 0 },
      { note: 'G#4', duration: 0.5, timestamp: 500 },
      { note: 'B4', duration: 0.75, timestamp: 1000 },
    ],
    category: 'pop',
    tempo: 126,
  },
  {
    id: 'river-flows-in-you',
    name: 'River Flows in You',
    artist: 'Yiruma',
    difficulty: 'intermediate',
    notes: [
      { note: 'A4', duration: 0.5, timestamp: 0 },
      { note: 'B4', duration: 0.5, timestamp: 500 },
      { note: 'C#5', duration: 0.5, timestamp: 1000 },
    ],
    category: 'movie',
    tempo: 72,
  },
  {
    id: 'happy-birthday',
    name: 'Happy Birthday',
    artist: 'Traditional',
    difficulty: 'beginner',
    notes: [
      { note: 'C4', duration: 0.25, timestamp: 0 },
      { note: 'C4', duration: 0.25, timestamp: 250 },
      { note: 'D4', duration: 0.5, timestamp: 500 },
      { note: 'C4', duration: 0.5, timestamp: 1000 },
      { note: 'F4', duration: 0.5, timestamp: 1500 },
    ],
    category: 'traditional',
    tempo: 100,
  },
  {
    id: 'fly-me-to-the-moon',
    name: 'Fly Me to the Moon',
    artist: 'Frank Sinatra',
    difficulty: 'intermediate',
    notes: [
      { note: 'C4', duration: 0.5, timestamp: 0 },
      { note: 'C4', duration: 0.5, timestamp: 500 },
      { note: 'D4', duration: 0.5, timestamp: 1000 },
      { note: 'E4', duration: 0.5, timestamp: 1500 },
    ],
    category: 'jazz',
    tempo: 120,
  },
  {
    id: 'piano-man',
    name: 'Piano Man (Intro)',
    artist: 'Billy Joel',
    difficulty: 'intermediate',
    notes: [
      { note: 'G4', duration: 0.5, timestamp: 0 },
      { note: 'A4', duration: 0.5, timestamp: 500 },
      { note: 'G4', duration: 0.5, timestamp: 1000 },
      { note: 'F4', duration: 0.5, timestamp: 1500 },
    ],
    category: 'pop',
    tempo: 90,
  },
  {
    id: 'let-it-be',
    name: 'Let It Be',
    artist: 'The Beatles',
    difficulty: 'beginner',
    notes: [
      { note: 'C4', duration: 0.5, timestamp: 0 },
      { note: 'E4', duration: 0.5, timestamp: 500 },
      { note: 'G4', duration: 1, timestamp: 1000 },
    ],
    category: 'pop',
    tempo: 78,
  },
  {
    id: 'silent-night',
    name: 'Silent Night',
    artist: 'Traditional',
    difficulty: 'beginner',
    notes: [
      { note: 'G4', duration: 0.5, timestamp: 0 },
      { note: 'A4', duration: 0.5, timestamp: 500 },
      { note: 'G4', duration: 1, timestamp: 1000 },
      { note: 'E4', duration: 1.5, timestamp: 1500 },
    ],
    category: 'traditional',
    tempo: 80,
  },
];

const CATEGORIES: { id: Category; label: string; icon: React.ReactNode }[] = [
  { id: 'classical', label: 'Classical', icon: <Music className="w-4 h-4" /> },
  { id: 'pop', label: 'Pop', icon: <Star className="w-4 h-4" /> },
  { id: 'traditional', label: 'Traditional', icon: <BookOpen className="w-4 h-4" /> },
  { id: 'movie', label: 'Movie', icon: <Play className="w-4 h-4" /> },
  { id: 'jazz', label: 'Jazz', icon: <ChevronRight className="w-4 h-4" /> },
];

export const MelodyLibrary: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const [sortBy, setSortBy] = useState<SortBy>('popular');
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [selectedMelody, setSelectedMelody] = useState<Melody | null>(null);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const getFilteredMelodies = () => {
    let filtered = MELODIES;

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        m =>
          m.name.toLowerCase().includes(query) ||
          m.artist.toLowerCase().includes(query)
      );
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(m => m.category === selectedCategory);
    }

    switch (sortBy) {
      case 'newest':
        break;
      case 'easiest':
        filtered.sort((a, b) => {
          const order = { beginner: 0, intermediate: 1, advanced: 2 };
          return order[a.difficulty] - order[b.difficulty];
        });
        break;
      case 'hardest':
        filtered.sort((a, b) => {
          const order = { beginner: 0, intermediate: 1, advanced: 2 };
          return order[b.difficulty] - order[a.difficulty];
        });
        break;
      default:
        break;
    }

    return filtered;
  };

  const filteredMelodies = getFilteredMelodies();

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'text-emerald-400 bg-emerald-400/20';
      case 'intermediate':
        return 'text-amber-400 bg-amber-400/20';
      case 'advanced':
        return 'text-rose-400 bg-rose-400/20';
      default:
        return 'text-neutral-400 bg-neutral-400/20';
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">Melody Library</h2>
        <p className="text-neutral-400">Learn and play your favorite songs</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500" />
          <input
            type="text"
            placeholder="Search melodies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-neutral-800 border border-neutral-700 rounded-xl text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500"
          />
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortBy)}
              className="pl-9 pr-8 py-3 bg-neutral-800 border border-neutral-700 rounded-xl text-white appearance-none cursor-pointer"
            >
              <option value="popular">Most Popular</option>
              <option value="newest">Newest</option>
              <option value="easiest">Easiest First</option>
              <option value="hardest">Hardest First</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`
            px-4 py-2 rounded-lg text-sm transition
            ${selectedCategory === 'all'
              ? 'bg-blue-500 text-white'
              : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
            }
          `}
        >
          All
        </button>
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition
              ${selectedCategory === cat.id
                ? 'bg-blue-500 text-white'
                : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
              }
            `}
          >
            {cat.icon}
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredMelodies.map(melody => (
          <div
            key={melody.id}
            className={`
              bg-gradient-to-br from-neutral-800 to-neutral-900
              border border-neutral-700 rounded-xl p-6 cursor-pointer
              transition-all hover:border-neutral-600 hover:shadow-lg
            `}
            onClick={() => setSelectedMelody(melody)}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                <Music className="w-6 h-6 text-white" />
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(melody.id);
                }}
                className={`p-2 rounded-lg transition ${
                  favorites.has(melody.id)
                    ? 'text-rose-400'
                    : 'text-neutral-600 hover:text-rose-400'
                }`}
              >
                <Heart
                  className="w-5 h-5"
                  fill={favorites.has(melody.id) ? 'currentColor' : 'none'}
                />
              </button>
            </div>

            <h3 className="text-lg font-semibold text-white mb-1">{melody.name}</h3>
            <p className="text-neutral-400 text-sm mb-4">{melody.artist}</p>

            <div className="flex items-center gap-3 flex-wrap">
              <span className={`
                px-2 py-1 rounded text-xs capitalize ${getDifficultyColor(melody.difficulty)}
              `}>
                {melody.difficulty}
              </span>
              <div className="flex items-center gap-1 text-neutral-500 text-sm">
                <Clock className="w-3 h-3" />
                {melody.tempo} BPM
              </div>
              <div className="flex items-center gap-1 text-neutral-500 text-sm">
                <span className="capitalize">{melody.category}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredMelodies.length === 0 && (
        <div className="text-center py-12 bg-neutral-800/50 rounded-xl">
          <Music className="w-12 h-12 text-neutral-600 mx-auto mb-4" />
          <div className="text-lg text-neutral-400">No melodies found</div>
          <p className="text-neutral-500 text-sm">Try adjusting your search or filters</p>
        </div>
      )}

      {selectedMelody && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedMelody(null)}
        >
          <div
            className="bg-neutral-900 rounded-2xl p-8 max-w-lg w-full border border-neutral-700"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                <Music className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{selectedMelody.name}</h3>
                <p className="text-neutral-400">{selectedMelody.artist}</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-neutral-800 rounded-xl p-3 text-center">
                <div className="text-sm text-neutral-400">Difficulty</div>
                <div className={`font-semibold capitalize ${getDifficultyColor(selectedMelody.difficulty).split(' ')[0]}`}>
                  {selectedMelody.difficulty}
                </div>
              </div>
              <div className="bg-neutral-800 rounded-xl p-3 text-center">
                <div className="text-sm text-neutral-400">Tempo</div>
                <div className="font-semibold text-white">{selectedMelody.tempo} BPM</div>
              </div>
              <div className="bg-neutral-800 rounded-xl p-3 text-center">
                <div className="text-sm text-neutral-400">Notes</div>
                <div className="font-semibold text-white">{selectedMelody.notes.length}</div>
              </div>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => {
                  setSelectedMelody(null);
                }}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:opacity-90 transition"
              >
                <Play className="w-5 h-5" />
                Learn This Song
              </button>
              <button
                onClick={() => setSelectedMelody(null)}
                className="w-full px-6 py-3 bg-neutral-800 text-neutral-400 rounded-xl hover:bg-neutral-700 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
