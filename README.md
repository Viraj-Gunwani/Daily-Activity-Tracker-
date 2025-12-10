# Daily Habit Tracker

A modern, dark-themed habit tracking application built with React, TypeScript, and Tailwind CSS. Track your daily habits, visualize trends, and achieve your goals.

## Features

- **Habit Management**: Define custom habits (8-9 by default), mark them as good or bad, and toggle activation
- **Daily Tracking**: Select any date and track habits with interactive checkboxes
- **Scoring System**: Automatic calculation of daily scores (+1 for good habits, -1 for bad habits)
- **Data Persistence**: All data automatically saved to localStorage for persistence across sessions
- **Trend Visualization**: Interactive line chart showing daily scores over time with crash day highlighting
- **Time Range Filtering**: View trends for the last 7 days, last 30 days, this month, or all time
- **Statistics Dashboard**: Best day, worst day, average score, and current streak metrics
- **Crash Day Highlighting**: Visual distinction for days with scores ≤ -2
- **Responsive Design**: Perfect functionality on desktop and mobile devices
- **Dark Theme**: Modern, premium SaaS aesthetic with dark background and accent colors

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling with dark theme
- **Recharts** - Interactive charts
- **Vite** - Build tool
- **localStorage** - Data persistence

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation & Running

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:5173/`

### Building for Production

```bash
npm run build
npm run preview
```

## Usage

1. **View Habits**: The app loads with 9 pre-populated sample habits
2. **Select Date**: Use the date picker to view and track any date
3. **Track Habits**: Check/uncheck habits to track completion
4. **View Score**: Daily score automatically updates in the header
5. **Manage Habits**: Click "Manage Habits" to add, edit, or delete habits
6. **View Trends**: Check the Score Trend graph with different time ranges
7. **View Stats**: See statistics for the selected time range

## Default Habits

Good Habits:
- Morning Exercise
- Read Book
- Meditate
- Drink Water
- Sleep 8 Hours
- No Social Media
- Healthy Meals
- Work on Project

Bad Habits:
- Junk Food

## Data Structure

### Habit
```typescript
{
  id: string;
  name: string;
  type: 'good' | 'bad';
  active: boolean;
}
```

### Daily Record
```typescript
{
  date: string; // YYYY-MM-DD format
  habitId: string;
  checked: boolean;
}
```

## Color Scheme

- **Background**: #0f0f0f (dark-bg)
- **Cards**: #1a1a1a (dark-card)
- **Borders**: #2a2a2a (dark-border)
- **Primary Action**: #3b82f6 (accent-blue)
- **Positive**: #10b981 (accent-green)
- **Negative/Crash**: #dc2626 (crash-red)

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint
- `npm run type-check` - Check TypeScript types

## Browser Support

Modern browsers with ES2020 support and localStorage enabled.

## License

MIT
