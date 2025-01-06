import React, { useState } from 'react';
import { useCalendar } from './context/CalendarContext';
import EventList from './EventList';
import EventModal from './EventModal';
import "./App.css"

const CalendarView = () => {
  const { state } = useCalendar();
  const [showModal, setShowModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null); // Track selected date for new event

  const handleDateClick = (date) => {
    setSelectedDate(date); // Set the selected date
    setShowModal(true); // Show the modal to add an event
  };

  const renderDays = () => {
    const days = [];
    const [year, month] = state.currentMonth.split('-');
    const firstDay = new Date(year, month - 1, 1).getDay();
    const daysInMonth = new Date(year, month, 0).getDate();

    // Create empty grid cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="empty-day"></div>);
    }

    // Create day cells for each day of the current month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = `${state.currentMonth}-${String(day).padStart(2, '0')}`;
      const hasEvents = state.events[date]?.length > 0;

      days.push(
        <div
          key={date}
          className={`day ${hasEvents ? 'has-events' : ''}`}
          onClick={() => handleDateClick(date)} // Open modal when day is clicked
        >
          {day}
        </div>
      );
    }

    return days;
  };

  return (
    <div className="calendar-view">
      <div className="days-grid">{renderDays()}</div>

      {/* Event List for the selected date */}
      {selectedDate && <EventList date={selectedDate} />}

      {/* Add Event Modal */}
      {showModal && (
        <EventModal
          closeModal={() => setShowModal(false)} // Close the modal
          date={selectedDate} // Pass the selected date to the modal
        />
      )}
    </div>
  );
};

export default CalendarView;
