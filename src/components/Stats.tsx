import { useState } from 'react';
import { HabitTrackerState } from '../types';
import { getStats, formatDateDisplay } from '../utils/calculations';

interface StatsProps {
  state: HabitTrackerState;
}

type TimeRange = 7 | 30 | 'month' | 'all';

export const Stats: React.FC<StatsProps> = ({ state }) => {
  const [timeRange, setTimeRange] = useState<TimeRange>(7);

  const stats = getStats(state, timeRange);

  const timeRangeOptions: { label: string; value: TimeRange }[] = [
    { label: 'Last 7 days', value: 7 },
    { label: 'Last 30 days', value: 30 },
    { label: 'This month', value: 'month' },
    { label: 'All time', value: 'all' },
  ];

  const StatCard = ({
    label,
    value,
    subtext,
    icon,
    color = 'text-gray-300',
  }: {
    label: string;
    value: string | number;
    subtext?: string;
    icon: string;
    color?: string;
  }) => (
    <div className="bg-dark-bg border border-dark-border rounded-lg p-4 flex flex-col items-start gap-2">
      <div className="flex items-center gap-2">
        <span className="text-2xl">{icon}</span>
        <span className="text-sm text-gray-400">{label}</span>
      </div>
      <div className={`text-2xl sm:text-3xl font-bold ${color}`}>{value}</div>
      {subtext && <span className="text-xs text-gray-500">{subtext}</span>}
    </div>
  );

  return (
    <div className="bg-dark-card border-b border-dark-border px-6 py-6 sm:px-8 sm:py-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold">Statistics</h2>
            
            {/* Time Range Buttons */}
            <div className="flex flex-wrap gap-2">
              {timeRangeOptions.map(option => (
                <button
                  key={option.value}
                  onClick={() => setTimeRange(option.value)}
                  className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                    timeRange === option.value
                      ? 'bg-accent-blue text-white'
                      : 'bg-dark-bg border border-dark-border text-gray-300 hover:border-dark-border/80'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              label="Best Day"
              value={stats.bestDay?.score ?? '—'}
              subtext={stats.bestDay ? formatDateDisplay(stats.bestDay.date) : 'No data'}
              icon="🏆"
              color="text-accent-green"
            />
            <StatCard
              label="Worst Day"
              value={stats.worstDay?.score ?? '—'}
              subtext={stats.worstDay ? formatDateDisplay(stats.worstDay.date) : 'No data'}
              icon="📉"
              color={stats.worstDay && stats.worstDay.score <= -2 ? 'text-crash-red' : 'text-yellow-500'}
            />
            <StatCard
              label="Average Score"
              value={stats.averageScore}
              subtext="per day"
              icon="📊"
              color="text-accent-blue"
            />
            <StatCard
              label="Current Streak"
              value={`${stats.currentStreak}`}
              subtext="days without crash"
              icon="🔥"
              color="text-accent-green"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
