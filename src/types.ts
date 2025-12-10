export interface Habit {
  id: string;
  name: string;
  type: 'good' | 'bad';
  active: boolean;
}

export interface DailyRecord {
  date: string;
  habitId: string;
  checked: boolean;
}

export interface HabitTrackerState {
  habits: Habit[];
  dailyRecords: DailyRecord[];
}

export interface DailyScore {
  date: string;
  score: number;
}

export interface Stats {
  bestDay: { date: string; score: number } | null;
  worstDay: { date: string; score: number } | null;
  averageScore: number;
  currentStreak: number;
}
