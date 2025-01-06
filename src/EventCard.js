import React, { useState } from "react";
import { useCalendar } from "./context/CalendarContext";
import EventModal from "./EventModal";
import "./App.css";

const EventCard = ({ event, date }) => {
  const { dispatch } = useCalendar();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Handle event deletion
  const handleDelete = async () => {
    try {
      // Make a DELETE request to the API
      await fetch(`http://localhost:5000/events/${event._id}`, { method: "DELETE" });

      // Dispatch the DELETE_EVENT action
      dispatch({
        type: "DELETE_EVENT",
        payload: { eventId: event._id, date },
      });

      // Refetch events after deletion to update the state
      fetchEvents();
    } catch (error) {
      console.error("Failed to delete event:", error);
    }
  };

  // Function to refetch events from the API
  const fetchEvents = async () => {
    try {
      const response = await fetch("http://localhost:5000/events");
      const data = await response.json();

      // Transform API data to match the `state.events` structure
      const eventsByDate = data.reduce((acc, event) => {
        acc[event.date] = acc[event.date] || [];
        acc[event.date].push(event);
        return acc;
      }, {});

      // Dispatch action to update events state
      dispatch({ type: "SET_EVENTS", payload: eventsByDate });
    } catch (err) {
      console.error("Failed to fetch events:", err);
    }
  };

  const handleUpdateClick = () => {
    setIsModalOpen(true);
  };

  return (
    <div className="event-card">
      <h3>{event.title}</h3>
      <p>{event.time}</p>
      <button onClick={handleUpdateClick}>Update</button>
      <button onClick={handleDelete}>Delete</button>

      {isModalOpen && (
        <EventModal
          closeModal={() => setIsModalOpen(false)}
          date={date}
          event={event} // Pass event data to the modal
        />
      )}
    </div>
  );
};

export default EventCard;
