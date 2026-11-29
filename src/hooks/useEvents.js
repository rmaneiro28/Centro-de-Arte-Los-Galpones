import { useState, useEffect, useCallback } from "react";
import { agendaEvents, centerInfo } from "../data/galponesData";

const EVENTS_KEY = "galpones_events";
const WEEK_LABEL_KEY = "galpones_week_label";

/**
 * Hook central de eventos.
 * Lee de localStorage si hay datos guardados; si no, usa los datos por defecto.
 * Expone funciones para agregar, editar y eliminar eventos.
 */
export function useEvents() {
  const [events, setEvents] = useState(() => {
    try {
      const stored = localStorage.getItem(EVENTS_KEY);
      return stored ? JSON.parse(stored) : agendaEvents;
    } catch {
      return agendaEvents;
    }
  });

  const [weekLabel, setWeekLabelState] = useState(() => {
    return localStorage.getItem(WEEK_LABEL_KEY) || centerInfo.weekLabel;
  });

  // Persiste en localStorage cada vez que cambia
  useEffect(() => {
    localStorage.setItem(EVENTS_KEY, JSON.stringify(events));
  }, [events]);

  const setWeekLabel = useCallback((label) => {
    setWeekLabelState(label);
    localStorage.setItem(WEEK_LABEL_KEY, label);
  }, []);

  const addEvent = useCallback((event) => {
    setEvents((prev) => {
      const newId = `evt-${Date.now()}`;
      return [...prev, { ...event, id: newId }];
    });
  }, []);

  const updateEvent = useCallback((id, updated) => {
    setEvents((prev) =>
      prev.map((e) => (e.id === id ? { ...e, ...updated } : e))
    );
  }, []);

  const deleteEvent = useCallback((id) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const resetToDefaults = useCallback(() => {
    setEvents(agendaEvents);
    setWeekLabelState(centerInfo.weekLabel);
    localStorage.removeItem(EVENTS_KEY);
    localStorage.removeItem(WEEK_LABEL_KEY);
  }, []);

  return {
    events,
    weekLabel,
    setWeekLabel,
    addEvent,
    updateEvent,
    deleteEvent,
    resetToDefaults,
  };
}
