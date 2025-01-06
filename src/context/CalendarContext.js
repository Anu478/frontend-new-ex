import React, { createContext, useReducer, useContext, useEffect } from "react";

// Create the Calendar Context
const CalendarContext = createContext();

// Initial state
const initialState = {
  events: {}, // Events grouped by date
  selectedDate: null, // Currently selected date
  currentMonth: new Date().toISOString().slice(0, 7), // Current month (YYYY-MM format)
};

// Reducer function to manage state
const calendarReducer = (state, action) => {
  switch (action.type) {
    case "SET_INITIAL_EVENTS": {
      return {
        ...state,
        events: action.payload,
      };
    }
    case "ADD_EVENT": {
      const { date, event } = action.payload;
      return {
        ...state,
        events: {
          ...state.events,
          [date]: [...(state.events[date] || []), event],
        },
      };
    }
    case "UPDATE_EVENT": {
      const { date, eventId, updatedEvent } = action.payload;
      if (!state.events[date]) {
        console.error(`No events found for the date: ${date}`);
        return state; // No change to the state
      }

      const updatedEvents = state.events[date].map((event) =>
        event._id === eventId ? { ...event, ...updatedEvent } : event
      );

      return {
        ...state,
        events: {
          ...state.events,
          [date]: updatedEvents,
        },
      };
    }

    case "DELETE_EVENT": {
      const { date, eventId } = action.payload;

      // Filter out the event with the matching ID
      const updatedEvents = state.events[date]?.filter((e) => e._id !== eventId);

      // If there are no events left for the date, remove the date key
      const newEvents =
        updatedEvents && updatedEvents.length > 0
          ? { ...state.events, [date]: updatedEvents }
          : Object.keys(state.events).reduce((acc, key) => {
            if (key !== date) acc[key] = state.events[key];
            return acc;
          }, {});

      return {
        ...state,
        events: newEvents,
      };
    }
    case "SET_SELECTED_DATE":
      return {
        ...state,
        selectedDate: action.payload,
      };
    case "SET_CURRENT_MONTH":
      return {
        ...state,
        currentMonth: action.payload,
      };
    default:
      return state;
  }
};


// CalendarProvider component to provide context
export const CalendarProvider = ({ children }) => {
  const [state, dispatch] = useReducer(calendarReducer, initialState);

  // Fetch events from the backend during app initialization
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch("http://localhost:5000/events");
        const data = await response.json();

        // Group events by date
        const eventsByDate = data.reduce((acc, event) => {
          acc[event.date] = acc[event.date] || [];
          acc[event.date].push(event);
          return acc;
        }, {});

        // Set initial events in state
        dispatch({ type: "SET_INITIAL_EVENTS", payload: eventsByDate });
      } catch (error) {
        console.error("Failed to fetch events:", error);
      }
    };

    fetchEvents();
  }, []);

  return (
    <CalendarContext.Provider value={{ state, dispatch }}>
      {children}
    </CalendarContext.Provider>
  );
};

// Custom hook to use the Calendar context
export const useCalendar = () => useContext(CalendarContext);
