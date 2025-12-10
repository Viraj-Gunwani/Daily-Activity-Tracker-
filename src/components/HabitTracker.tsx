import React, { useState } from 'react';
import { HabitTrackerState } from '../types';
import { isHabitCheckedForDate } from '../utils/storage';

interface HabitTrackerProps {
  state: HabitTrackerState;
  selectedDate: string;
  onDateChange: (date: string) => void;
  onHabitToggle: (habitId: string, checked: boolean) => void;
  onManageHabits: () => void;
}

export const HabitTracker: React.FC<HabitTrackerProps> = ({
  state,
  selectedDate,
  onDateChange,
  onHabitToggle,
  onManageHabits,
}) => {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const activeHabits = state.habits.filter(h => h.active);

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onDateChange(e.target.value);
    setShowDatePicker(false);
  };

  return (
    <div className="bg-dark-card border-b border-dark-border px-6 py-6 sm:px-8 sm:py-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-6">
          {/* Date Picker */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="relative w-full sm:w-auto">
              <button
                onClick={() => setShowDatePicker(!showDatePicker)}
                className="w-full sm:w-auto px-4 py-2 bg-accent-blue text-white rounded-lg font-medium hover:bg-blue-600 transition-colors"
              >
                📅 {selectedDate}
              </button>
              {showDatePicker && (
                <div className="absolute top-full mt-2 z-10">
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={handleDateChange}
                    className="px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-white w-full"
                    autoFocus
                  />
                </div>
              )}
            </div>
            <button
              onClick={onManageHabits}
              className="w-full sm:w-auto px-4 py-2 bg-dark-border text-white rounded-lg font-medium hover:bg-dark-border/80 transition-colors"
            >
              ⚙️ Manage Habits
            </button>
          </div>

          {/* Habits List */}
          <div className="space-y-3">
            {activeHabits.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <p>No active habits. Add some to get started!</p>
              </div>
            ) : (
              activeHabits.map(habit => {
                const isChecked = isHabitCheckedForDate(state, selectedDate, habit.id);
                const badgeColor = habit.type === 'good' ? 'bg-accent-green/20 text-accent-green' : 'bg-crash-red/20 text-crash-red';
                
                return (
                  <div
                    key={habit.id}
                    className="flex items-center gap-3 p-3 bg-dark-bg border border-dark-border rounded-lg hover:border-dark-border/80 transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={(e) => onHabitToggle(habit.id, e.target.checked)}
                      className="w-5 h-5 rounded cursor-pointer accent-accent-blue"
                    />
                    <span className="flex-1 text-base sm:text-lg">{habit.name}</span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${badgeColor}`}>
                      {habit.type === 'good' ? '+1' : '-1'}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
