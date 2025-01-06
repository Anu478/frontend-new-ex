import React, { useEffect, useState } from "react";
import { useCalendar } from "./context/CalendarContext";
import EventCard from "./EventCard";
import "./App.css";

const EventList = ({ date }) => {
  const { state, dispatch } = useCalendar();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const response = await fetch("http://localhost:5000/events");
        if (!response.ok) {
          throw new Error("Failed to fetch events");
        }
        const data = await response.json();

        // Transform API data to match the `state.events` structure
        const eventsByDate = data.reduce((acc, event) => {
          acc[event.date] = acc[event.date] || [];
          acc[event.date].push(event);
          return acc;
        }, {});

        // Update the context with the fetched events
        dispatch({ type: "SET_EVENTS", payload: eventsByDate });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [dispatch]);

  const events = state.events[date] || [];

  if (loading) {
    return <p>Loading events...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div className="event-list">
      <h2>Events for {date}</h2>
      {events.length > 0 ? (
        events.map((event) => <EventCard key={event._id} event={event} />)
      ) : (
        <p>No events for this date.</p>
      )}
    </div>
  );
};

export default EventList;
