import React from 'react';
import { useCalendar } from './context/CalendarContext';
import './App.css';

const Header = () => {
  const { state, dispatch } = useCalendar();

  const handlePreviousMonth = () => {
    const [year, month] = state.currentMonth.split('-').map(Number);
    let newYear = year;
    let newMonth = month - 1;

    if (newMonth < 1) {
      newMonth = 12; // Wrap to December
      newYear -= 1; // Go to previous year
    }

    // Format the new month and year as 'YYYY-MM'
    const newCurrentMonth = `${newYear}-${String(newMonth).padStart(2, '0')}`;
    dispatch({ type: 'SET_CURRENT_MONTH', payload: newCurrentMonth });
  };

  const handleNextMonth = () => {
    const [year, month] = state.currentMonth.split('-').map(Number);
    let newYear = year;
    let newMonth = month + 1;

    if (newMonth > 12) {
      newMonth = 1; // Wrap to January
      newYear += 1; // Go to next year
    }

    // Format the new month and year as 'YYYY-MM'
    const newCurrentMonth = `${newYear}-${String(newMonth).padStart(2, '0')}`;
    dispatch({ type: 'SET_CURRENT_MONTH', payload: newCurrentMonth });
  };

  return (
    <header className="header">
      <button onClick={handlePreviousMonth}>Previous</button>
      <h1>{state.currentMonth}</h1>
      <button onClick={handleNextMonth}>Next</button>
    </header>
  );
};

export default Header;
