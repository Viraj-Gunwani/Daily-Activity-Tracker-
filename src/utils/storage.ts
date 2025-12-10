import { HabitTrackerState, Habit, DailyRecord } from '../types';

const STORAGE_KEY = 'habit-tracker-data';

const defaultHabits: Habit[] = [
  { id: '1', name: 'Morning Exercise', type: 'good', active: true },
  { id: '2', name: 'Read Book', type: 'good', active: true },
  { id: '3', name: 'Meditate', type: 'good', active: true },
  { id: '4', name: 'Drink Water', type: 'good', active: true },
  { id: '5', name: 'Sleep 8 Hours', type: 'good', active: true },
  { id: '6', name: 'No Social Media', type: 'good', active: true },
  { id: '7', name: 'Healthy Meals', type: 'good', active: true },
  { id: '8', name: 'Work on Project', type: 'good', active: true },
  { id: '9', name: 'Junk Food', type: 'bad', active: true },
];

export const getInitialState = (): HabitTrackerState => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  return {
    habits: defaultHabits,
    dailyRecords: [],
  };
};

export const saveState = (state: HabitTrackerState): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};

export const addHabit = (state: HabitTrackerState, habit: Habit): HabitTrackerState => {
  const newState = {
    ...state,
    habits: [...state.habits, habit],
  };
  saveState(newState);
  return newState;
};

export const updateHabit = (state: HabitTrackerState, id: string, updates: Partial<Habit>): HabitTrackerState => {
  const newState = {
    ...state,
    habits: state.habits.map(h => h.id === id ? { ...h, ...updates } : h),
  };
  saveState(newState);
  return newState;
};

export const deleteHabit = (state: HabitTrackerState, id: string): HabitTrackerState => {
  const newState = {
    ...state,
    habits: state.habits.filter(h => h.id !== id),
    dailyRecords: state.dailyRecords.filter(r => r.habitId !== id),
  };
  saveState(newState);
  return newState;
};

export const toggleHabitRecord = (
  state: HabitTrackerState,
  date: string,
  habitId: string,
  checked: boolean
): HabitTrackerState => {
  const existing = state.dailyRecords.find(r => r.date === date && r.habitId === habitId);
  
  let newRecords: DailyRecord[];
  if (existing) {
    newRecords = state.dailyRecords.map(r =>
      r.date === date && r.habitId === habitId ? { ...r, checked } : r
    );
  } else {
    newRecords = [...state.dailyRecords, { date, habitId, checked }];
  }
  
  const newState = {
    ...state,
    dailyRecords: newRecords,
  };
  saveState(newState);
  return newState;
};

export const isHabitCheckedForDate = (
  state: HabitTrackerState,
  date: string,
  habitId: string
): boolean => {
  const record = state.dailyRecords.find(r => r.date === date && r.habitId === habitId);
  return record?.checked || false;
};
