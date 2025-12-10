import { formatDateDisplay, getDailyLabel, getDailyLabelColor, calculateDailyScore } from '../utils/calculations';
import { HabitTrackerState } from '../types';

interface HeaderProps {
  state: HabitTrackerState;
  selectedDate: string;
}

export const Header: React.FC<HeaderProps> = ({ state, selectedDate }) => {
  const todayScore = calculateDailyScore(state, selectedDate);
  const label = getDailyLabel(todayScore);
  const labelColor = getDailyLabelColor(todayScore);

  return (
    <div className="bg-dark-card border-b border-dark-border px-6 py-6 sm:px-8 sm:py-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Daily Habit Tracker
            </h1>
            <p className="text-gray-400 mt-1 text-sm sm:text-base">
              {formatDateDisplay(selectedDate)}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-baseline gap-2">
              <span className="text-5xl sm:text-6xl font-bold">{todayScore}</span>
              <span className="text-lg text-gray-400">points</span>
            </div>
            <div className={`text-sm sm:text-base font-medium ${labelColor}`}>
              {label}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
