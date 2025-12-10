import { useState, useEffect } from 'react';
import { HabitTrackerState, Habit } from './types';
import { getInitialState, saveState, addHabit, updateHabit, deleteHabit, toggleHabitRecord } from './utils/storage';
import { formatDate } from './utils/calculations';
import { Header } from './components/Header';
import { HabitTracker } from './components/HabitTracker';
import { Chart } from './components/Chart';
import { Stats } from './components/Stats';
import { HabitManagementModal } from './components/HabitManagementModal';

function App() {
  const [state, setState] = useState<HabitTrackerState>(getInitialState());
  const [selectedDate, setSelectedDate] = useState<string>(formatDate(new Date()));
  const [showModal, setShowModal] = useState(false);

  // Load state from localStorage on mount
  useEffect(() => {
    const initialState = getInitialState();
    setState(initialState);
  }, []);

  // Auto-save to localStorage whenever state changes
  useEffect(() => {
    saveState(state);
  }, [state]);

  const handleDateChange = (date: string) => {
    setSelectedDate(date);
  };

  const handleHabitToggle = (habitId: string, checked: boolean) => {
    const newState = toggleHabitRecord(state, selectedDate, habitId, checked);
    setState(newState);
  };

  const handleAddHabit = (habit: Habit) => {
    const newState = addHabit(state, habit);
    setState(newState);
  };

  const handleUpdateHabit = (id: string, updates: Partial<Habit>) => {
    const newState = updateHabit(state, id, updates);
    setState(newState);
  };

  const handleDeleteHabit = (id: string) => {
    const newState = deleteHabit(state, id);
    setState(newState);
  };

  return (
    <div className="min-h-screen bg-dark-bg text-white">
      <Header state={state} selectedDate={selectedDate} />
      <HabitTracker
        state={state}
        selectedDate={selectedDate}
        onDateChange={handleDateChange}
        onHabitToggle={handleHabitToggle}
        onManageHabits={() => setShowModal(true)}
      />
      <Chart state={state} />
      <Stats state={state} />
      
      <HabitManagementModal
        state={state}
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onAddHabit={handleAddHabit}
        onUpdateHabit={handleUpdateHabit}
        onDeleteHabit={handleDeleteHabit}
      />
    </div>
  );
}

export default App;
