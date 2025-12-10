import React, { useState } from 'react';
import { HabitTrackerState, Habit } from '../types';

interface HabitManagementModalProps {
  state: HabitTrackerState;
  isOpen: boolean;
  onClose: () => void;
  onAddHabit: (habit: Habit) => void;
  onUpdateHabit: (id: string, updates: Partial<Habit>) => void;
  onDeleteHabit: (id: string) => void;
}

export const HabitManagementModal: React.FC<HabitManagementModalProps> = ({
  state,
  isOpen,
  onClose,
  onAddHabit,
  onUpdateHabit,
  onDeleteHabit,
}) => {
  const [newHabitName, setNewHabitName] = useState('');
  const [newHabitType, setNewHabitType] = useState<'good' | 'bad'>('good');

  const handleAddHabit = () => {
    if (newHabitName.trim()) {
      onAddHabit({
        id: Date.now().toString(),
        name: newHabitName.trim(),
        type: newHabitType,
        active: true,
      });
      setNewHabitName('');
      setNewHabitType('good');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-dark-card border border-dark-border rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-dark-card border-b border-dark-border px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold">Manage Habits</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors text-2xl"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-6 space-y-6">
          {/* Add New Habit */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Add New Habit</h3>
            <div className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Habit name (e.g., 'Drink Water')"
                value={newHabitName}
                onChange={(e) => setNewHabitName(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') handleAddHabit();
                }}
                className="px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent-blue transition-colors"
              />
              <div className="flex gap-3">
                <select
                  value={newHabitType}
                  onChange={(e) => setNewHabitType(e.target.value as 'good' | 'bad')}
                  className="flex-1 px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-white focus:outline-none focus:border-accent-blue transition-colors"
                >
                  <option value="good">Good Habit (+1)</option>
                  <option value="bad">Bad Habit (-1)</option>
                </select>
                <button
                  onClick={handleAddHabit}
                  className="px-6 py-2 bg-accent-blue text-white rounded-lg font-medium hover:bg-blue-600 transition-colors"
                >
                  Add
                </button>
              </div>
            </div>
          </div>

          {/* Existing Habits */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">
              Your Habits ({state.habits.length})
            </h3>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {state.habits.map(habit => (
                <div
                  key={habit.id}
                  className="flex items-center justify-between gap-3 p-4 bg-dark-bg border border-dark-border rounded-lg hover:border-dark-border/80 transition-colors"
                >
                  <div className="flex items-center gap-3 flex-1">
                    <div className="flex flex-col gap-1 flex-1">
                      <input
                        type="text"
                        value={habit.name}
                        onChange={(e) => onUpdateHabit(habit.id, { name: e.target.value })}
                        className="px-2 py-1 bg-dark-border/50 border border-dark-border rounded text-white focus:outline-none focus:border-accent-blue transition-colors"
                      />
                      <div className="flex gap-2 items-center">
                        <select
                          value={habit.type}
                          onChange={(e) => onUpdateHabit(habit.id, { type: e.target.value as 'good' | 'bad' })}
                          className="px-2 py-1 text-sm bg-dark-border/50 border border-dark-border rounded text-white focus:outline-none focus:border-accent-blue transition-colors"
                        >
                          <option value="good">Good (+1)</option>
                          <option value="bad">Bad (-1)</option>
                        </select>
                        <button
                          onClick={() => onUpdateHabit(habit.id, { active: !habit.active })}
                          className={`px-3 py-1 text-sm rounded font-medium transition-colors ${
                            habit.active
                              ? 'bg-accent-green/20 text-accent-green'
                              : 'bg-gray-600/20 text-gray-400'
                          }`}
                        >
                          {habit.active ? 'Active' : 'Inactive'}
                        </button>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => onDeleteHabit(habit.id)}
                    className="px-3 py-1 bg-crash-red/20 text-crash-red rounded font-medium hover:bg-crash-red/30 transition-colors flex-shrink-0"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-dark-card border-t border-dark-border px-6 py-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-accent-blue text-white rounded-lg font-medium hover:bg-blue-600 transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
