import { HabitTrackerState, DailyScore, Stats } from '../types';

export const calculateDailyScore = (state: HabitTrackerState, date: string): number => {
  let score = 0;
  
  state.habits.forEach(habit => {
    if (!habit.active) return;
    
    const record = state.dailyRecords.find(r => r.date === date && r.habitId === habit.id);
    if (record?.checked) {
      score += habit.type === 'good' ? 1 : -1;
    }
  });
  
  return score;
};

export const getDailyScoresForRange = (
  state: HabitTrackerState,
  days: number | 'month' | 'all'
): DailyScore[] => {
  const today = new Date();
  let startDate = new Date();
  
  if (days === 'month') {
    startDate = new Date(today.getFullYear(), today.getMonth(), 1);
  } else if (days === 'all') {
    // Get all dates with records
    const dates = new Set(state.dailyRecords.map(r => r.date));
    const minDate = dates.size > 0 
      ? new Date(Math.min(...Array.from(dates).map(d => new Date(d).getTime())))
      : today;
    startDate = minDate;
  } else {
    startDate.setDate(today.getDate() - (days - 1));
  }
  
  startDate.setHours(0, 0, 0, 0);
  const scores: DailyScore[] = [];
  
  const current = new Date(startDate);
  while (current <= today) {
    const dateStr = current.toISOString().split('T')[0];
    const score = calculateDailyScore(state, dateStr);
    scores.push({ date: dateStr, score });
    current.setDate(current.getDate() + 1);
  }
  
  return scores;
};

export const getStats = (state: HabitTrackerState, days: number | 'month' | 'all'): Stats => {
  const scores = getDailyScoresForRange(state, days);
  
  if (scores.length === 0) {
    return {
      bestDay: null,
      worstDay: null,
      averageScore: 0,
      currentStreak: 0,
    };
  }
  
  const bestDay = scores.reduce((best, current) => 
    current.score > best.score ? current : best
  );
  
  const worstDay = scores.reduce((worst, current) =>
    current.score < worst.score ? current : worst
  );
  
  const averageScore = scores.reduce((sum, s) => sum + s.score, 0) / scores.length;
  
  // Calculate current streak (non-negative days from today backwards)
  let streak = 0;
  const today = new Date();
  const current = new Date(today);
  
  // eslint-disable-next-line no-constant-condition
  while (true) {
    const dateStr = current.toISOString().split('T')[0];
    const score = calculateDailyScore(state, dateStr);
    if (score < 0) {
      break;
    }
    streak++;
    current.setDate(current.getDate() - 1);
  }
  
  return {
    bestDay: { date: bestDay.date, score: bestDay.score },
    worstDay: { date: worstDay.date, score: worstDay.score },
    averageScore: Math.round(averageScore * 10) / 10,
    currentStreak: streak,
  };
};

export const formatDate = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

export const formatDateDisplay = (dateStr: string): string => {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

export const getDailyLabel = (score: number): string => {
  if (score > 0) return 'Great Day! 🎉';
  if (score === 0) return 'Neutral Day';
  if (score >= -1) return 'Challenging Day';
  return 'Crash Day';
};

export const getDailyLabelColor = (score: number): string => {
  if (score > 0) return 'text-accent-green';
  if (score === 0) return 'text-gray-400';
  if (score >= -1) return 'text-yellow-500';
  return 'text-crash-red';
};
