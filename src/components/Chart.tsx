import { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { HabitTrackerState } from '../types';
import { getDailyScoresForRange, formatDateDisplay } from '../utils/calculations';

interface ChartProps {
  state: HabitTrackerState;
}

type TimeRange = 7 | 30 | 'month' | 'all';

export const Chart: React.FC<ChartProps> = ({ state }) => {
  const [timeRange, setTimeRange] = useState<TimeRange>(7);

  const scores = getDailyScoresForRange(state, timeRange);
  
  const chartData = scores.map(s => ({
    ...s,
    date: s.date.slice(5), // Show MM-DD format
    fullDate: s.date,
    isCrashDay: s.score <= -2,
  }));

  const timeRangeOptions: { label: string; value: TimeRange }[] = [
    { label: 'Last 7 days', value: 7 },
    { label: 'Last 30 days', value: 30 },
    { label: 'This month', value: 'month' },
    { label: 'All time', value: 'all' },
  ];

  return (
    <div className="bg-dark-card border-b border-dark-border px-6 py-6 sm:px-8 sm:py-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold">Score Trend</h2>
            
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

          {/* Chart */}
          {chartData.length > 0 ? (
            <div className="bg-dark-bg rounded-lg p-4 overflow-x-auto">
              <ResponsiveContainer width="100%" height={300} minWidth={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                  <XAxis
                    dataKey="date"
                    stroke="#666"
                    style={{ fontSize: '12px' }}
                  />
                  <YAxis
                    stroke="#666"
                    style={{ fontSize: '12px' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1a1a1a',
                      border: '1px solid #2a2a2a',
                      borderRadius: '8px',
                      color: '#fff',
                    }}
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    formatter={(value: number, _name: string, props: any) => {
                      // eslint-disable-next-line @typescript-eslint/no-explicit-any
                      const isCrash = (props.payload as any).isCrashDay;
                      const color = isCrash ? '#dc2626' : value > 0 ? '#10b981' : '#f59e0b';
                      return [
                        <span style={{ color }}>{value}</span>,
                        'Score',
                      ];
                    }}
                    labelFormatter={(label) => {
                      const dateObj = chartData.find(d => d.date === label);
                      return dateObj ? `${formatDateDisplay(dateObj.fullDate)}` : label;
                    }}
                  />
                  <ReferenceLine y={0} stroke="#444" strokeDasharray="5 5" />
                  <Line
                    type="monotone"
                    dataKey="score"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={(props) => {
                      const { cx, cy, payload } = props;
                      const isCrash = payload.isCrashDay;
                      const color = isCrash ? '#dc2626' : payload.score > 0 ? '#10b981' : '#f59e0b';
                      return (
                        <circle
                          cx={cx}
                          cy={cy}
                          r={isCrash ? 5 : 4}
                          fill={color}
                          stroke={isCrash ? '#dc2626' : '#3b82f6'}
                          strokeWidth={isCrash ? 2 : 1}
                        />
                      );
                    }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="bg-dark-bg rounded-lg p-8 text-center text-gray-400">
              <p>No data available for the selected time range</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
