import React, { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, Clock, Target, Trophy, Flame, Calendar, Music, BarChart2, PieChart as PieChartIcon } from 'lucide-react';

interface SessionStats {
  id: string;
  date: Date;
  duration: number;
  notesPlayed: number;
  accuracy: number;
  melody?: string;
}

interface DailyStats {
  date: string;
  sessions: number;
  notes: number;
  duration: number;
}

interface WeeklyStats {
  day: string;
  sessions: number;
}

const generateMockSessions = (): SessionStats[] => {
  const sessions: SessionStats[] = [];
  const now = new Date();

  for (let i = 0; i < 30; i++) {
    const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    sessions.push({
      id: `s${i}`,
      date,
      duration: Math.floor(Math.random() * 30 + 5),
      notesPlayed: Math.floor(Math.random() * 200 + 50),
      accuracy: Math.floor(Math.random() * 30 + 70),
    });
  }
  return sessions;
};

const sessions = generateMockSessions();

const MOCK_STATS = {
  totalNotes: 15420,
  totalSessions: 87,
  totalTime: 1245,
  averageAccuracy: 85,
  streak: 12,
  lastPlayed: new Date(),
  melodiesCompleted: ['Twinkle Twinkle', 'Für Elise', 'Ode to Joy'],
  topNotes: [
    { note: 'C4', count: 2340 },
    { note: 'G4', count: 1980 },
    { note: 'D4', count: 1456 },
    { note: 'A4', count: 1230 },
    { note: 'E4', count: 980 },
  ],
};

const WEEKLY_DATA: WeeklyStats[] = [
  { day: 'Mon', sessions: 3 },
  { day: 'Tue', sessions: 5 },
  { day: 'Wed', sessions: 2 },
  { day: 'Thu', sessions: 4 },
  { day: 'Fri', sessions: 6 },
  { day: 'Sat', sessions: 8 },
  { day: 'Sun', sessions: 7 },
];

const DAILY_DATA: DailyStats[] = [
  { date: 'Week 1', sessions: 12, notes: 3200, duration: 45 },
  { date: 'Week 2', sessions: 15, notes: 4100, duration: 58 },
  { date: 'Week 3', sessions: 18, notes: 5300, duration: 72 },
  { date: 'Week 4', sessions: 20, notes: 5800, duration: 85 },
];

export const StatisticsScreen: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'all'>('week');
  const [selectedMetric, setSelectedMetric] = useState<'sessions' | 'notes' | 'duration'>('notes');

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  const getFilteredSessions = () => {
    const now = new Date();
    switch (timeRange) {
      case 'week':
        return sessions.filter(s => (now.getTime() - s.date.getTime()) < 7 * 24 * 60 * 60 * 1000);
      case 'month':
        return sessions.filter(s => (now.getTime() - s.date.getTime()) < 30 * 24 * 60 * 60 * 1000);
      default:
        return sessions;
    }
  };

  const filteredSessions = getFilteredSessions();
  const totalNotes = filteredSessions.reduce((sum, s) => sum + s.notesPlayed, 0);
  const totalDuration = filteredSessions.reduce((sum, s) => sum + s.duration, 0);
  const avgAccuracy = filteredSessions.length > 0
    ? Math.round(filteredSessions.reduce((sum, s) => sum + s.accuracy, 0) / filteredSessions.length)
    : 0;

  const maxSessions = Math.max(...WEEKLY_DATA.map(w => w.sessions));

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">Statistics</h2>
        <p className="text-neutral-400">Track your piano journey</p>
      </div>

      <div className="flex justify-center gap-2">
        {[('week', 'Last 7 Days'), ('month', 'Last 30 Days'), ('all', 'All Time')].map(([key, label]) => (
          <button
            key={key}
            onClick={() => setTimeRange(key as 'week' | 'month' | 'all')}
            className={`
              px-4 py-2 rounded-lg text-sm transition
              ${timeRange === key
                ? 'bg-blue-500 text-white'
                : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
              }
            `}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/10 border border-blue-500/30 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <Target className="w-5 h-5 text-blue-400" />
            </div>
            <div className="text-neutral-400">Total Notes</div>
          </div>
          <div className="text-4xl font-bold text-white mb-1">
            {totalNotes.toLocaleString()}
          </div>
          <div className="flex items-center gap-1 text-emerald-400 text-sm">
            <TrendingUp className="w-4 h-4" />
            +{Math.round(totalNotes * 0.1)} this period
          </div>
        </div>

        <div className="bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 border border-emerald-500/30 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
              <Clock className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="text-neutral-400">Practice Time</div>
          </div>
          <div className="text-4xl font-bold text-white mb-1">
            {formatTime(totalDuration)}
          </div>
          <div className="flex items-center gap-1 text-emerald-400 text-sm">
            <TrendingUp className="w-4 h-4" />
            +{formatTime(Math.round(totalDuration * 0.15))} this period
          </div>
        </div>

        <div className="bg-gradient-to-br from-amber-500/20 to-amber-600/10 border border-amber-500/30 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-amber-400" />
            </div>
            <div className="text-neutral-400">Accuracy</div>
          </div>
          <div className="text-4xl font-bold text-white mb-1">{avgAccuracy}%</div>
          <div className="flex items-center gap-1 text-emerald-400 text-sm">
            <TrendingUp className="w-4 h-4" />
            +{Math.round(avgAccuracy * 0.03)}% improvement
          </div>
        </div>

        <div className="bg-gradient-to-br from-rose-500/20 to-rose-600/10 border border-rose-500/30 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-rose-500/20 flex items-center justify-center">
              <Flame className="w-5 h-5 text-rose-400" />
            </div>
            <div className="text-neutral-400">Practice Streak</div>
          </div>
          <div className="text-4xl font-bold text-white mb-1">{MOCK_STATS.streak}</div>
          <div className="text-neutral-400 text-sm">days in a row</div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Weekly Activity</h3>
            <div className="flex gap-1">
              {[('sessions', BarChart2), ('notes', Target), ('duration', Clock)].map(([key, Icon]) => (
                <button
                  key={key}
                  onClick={() => setSelectedMetric(key as typeof selectedMetric)}
                  className={`
                    p-2 rounded transition
                    ${selectedMetric === key
                      ? 'bg-blue-500/20 text-blue-400'
                      : 'text-neutral-500 hover:text-neutral-400'
                    }
                  `}
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-end gap-2 h-40">
            {WEEKLY_DATA.map((day, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t transition-all"
                  style={{ height: `${(day.sessions / maxSessions) * 100}%` }}
                />
                <span className="text-xs text-neutral-500">{day.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Most Played Notes</h3>
          <div className="space-y-3">
            {MOCK_STATS.topNotes.map((n, i) => {
              const maxCount = MOCK_STATS.topNotes[0].count;
              return (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-8 text-neutral-400 text-sm font-mono">{n.note}</div>
                  <div className="flex-1 h-6 bg-neutral-900 rounded overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-blue-400 transition-all"
                      style={{ width: `${(n.count / maxCount) * 100}%` }}
                    />
                  </div>
                  <div className="w-16 text-right text-neutral-400 text-sm">{n.count}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-6">Completed Melodies</h3>
        <div className="flex flex-wrap gap-3">
          {MOCK_STATS.melodiesCompleted.map((melody, i) => (
            <div
              key={i}
              className="flex items-center gap-2 px-4 py-2 bg-neutral-900 rounded-lg border border-neutral-800"
            >
              <Music className="w-4 h-4 text-blue-400" />
              <span className="text-neutral-200">{melody}</span>
              <Trophy className="w-4 h-4 text-amber-400" />
            </div>
          ))}
        </div>
      </div>

      <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-6">Recent Sessions</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-neutral-400 border-b border-neutral-700">
                <th className="text-left py-3 px-2">Date</th>
                <th className="text-right py-3 px-2">Duration</th>
                <th className="text-right py-3 px-2">Notes</th>
                <th className="text-right py-3 px-2">Accuracy</th>
              </tr>
            </thead>
            <tbody>
              {filteredSessions.slice(0, 10).map((session, i) => (
                <tr key={i} className="border-b border-neutral-800/50 hover:bg-neutral-800/30">
                  <td className="py-3 px-2 text-neutral-200">
                    {session.date.toLocaleDateString()}
                  </td>
                  <td className="py-3 px-2 text-right text-neutral-400">
                    {session.duration}m
                  </td>
                  <td className="py-3 px-2 text-right text-neutral-400">
                    {session.notesPlayed}
                  </td>
                  <td className="py-3 px-2 text-right">
                    <span className={`font-medium ${session.accuracy >= 85 ? 'text-emerald-400' : session.accuracy >= 70 ? 'text-amber-400' : 'text-rose-400'}`}>
                      {session.accuracy}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
