import React, { useState, useEffect } from "react";
import { useCalendar } from "./context/CalendarContext";
import "./App.css";

const EventModal = ({ closeModal, date, event }) => {
  const { dispatch } = useCalendar();
  const [formData, setFormData] = useState({ title: "", time: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Prefill the form data if an event is passed
  useEffect(() => {
    if (event) {
      setFormData({
        title: event.title,
        time: event.time,
      });
    }
  }, [event]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const updatedEvent = {
      title: formData.title,
      time: formData.time,
      date,
    };

    try {
      setLoading(true);
      setError(null);

      if (event) {
        // Update the event
        const response = await fetch(`http://localhost:5000/events/${event._id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedEvent),
        });

        if (!response.ok) {
          throw new Error("Failed to update event");
        }

        const updatedEventFromApi = await response.json();

        // Dispatch the UPDATE_EVENT action
        dispatch({
          type: "UPDATE_EVENT",
          payload: {
            date,
            eventId: event._id,
            updatedEvent: updatedEventFromApi,
          },
        });
      } else {
        // Create a new event
        const response = await fetch("http://localhost:5000/events", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedEvent),
        });

        if (!response.ok) {
          throw new Error("Failed to add event");
        }

        const savedEvent = await response.json();

        // Dispatch the ADD_EVENT action
        dispatch({
          type: "ADD_EVENT",
          payload: { date, event: savedEvent },
        });
      }

      closeModal();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="event-modal">
      <form onSubmit={handleSubmit}>
        <h3>{event ? "Update Event" : "Add Event"} for {date}</h3>
        {error && <p className="error">{error}</p>}
        <input
          type="text"
          name="title"
          placeholder="Event Title"
          value={formData.title}
          onChange={handleChange}
          required
        />
        <input
          type="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? (event ? "Updating..." : "Adding...") : event ? "Update Event" : "Add Event"}
        </button>
        <button type="button" onClick={closeModal}>
          Cancel
        </button>
      </form>
    </div>
  );
};

export default EventModal;
