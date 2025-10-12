import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CalendarEvent, Contact, MemoryNote, Patient, Reminder } from '../types';
import { v4 as uuid } from 'uuid';
import { scheduleReminderNotification, cancelReminderNotification } from '../services/notifications';
import { seedPatients, seedReminders } from '../data/seed';

interface DataContextValue {
  events: CalendarEvent[];
  reminders: Reminder[];
  notes: MemoryNote[];
  patients: Patient[];
  contacts: Contact[];
  loading: boolean;
  addEvent: (event: Omit<CalendarEvent, 'id' | 'createdAt' | 'updatedAt'>) => Promise<CalendarEvent>;
  addReminder: (reminder: Omit<Reminder, 'id' | 'createdAt' | 'updatedAt'>) => Promise<Reminder>;
  toggleReminder: (id: string, completed: boolean) => Promise<void>;
  addNote: (note: Omit<MemoryNote, 'id' | 'createdAt' | 'updatedAt'>) => Promise<MemoryNote>;
  upsertContact: (contact: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }) => Promise<Contact>;
  upsertPatient: (patient: Omit<Patient, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }) => Promise<Patient>;
  deleteReminder: (id: string) => Promise<void>;
}

const STORAGE_KEY = 'APH_DATA_STATE_V1';

const DataContext = createContext<DataContextValue>({
  events: [],
  reminders: [],
  notes: [],
  patients: [],
  contacts: [],
  loading: true,
  addEvent: async () => Promise.reject(),
  addReminder: async () => Promise.reject(),
  toggleReminder: async () => undefined,
  addNote: async () => Promise.reject(),
  upsertContact: async () => Promise.reject(),
  upsertPatient: async () => Promise.reject(),
  deleteReminder: async () => Promise.reject()
});

const withTimestamps = <T extends object>(data: T) => ({
  ...data,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
});

export const DataProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [notes, setNotes] = useState<MemoryNote[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          setEvents(parsed.events || []);
          setReminders(parsed.reminders || []);
          setNotes(parsed.notes || []);
          setPatients(parsed.patients || []);
          setContacts(parsed.contacts || []);
        } else {
          setPatients(seedPatients);
          setReminders(seedReminders);
        }
      } catch (error) {
        console.error('Failed to load data', error);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  useEffect(() => {
    if (!loading) {
      AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ events, reminders, notes, patients, contacts })
      ).catch((error) => console.error('Failed to persist data', error));
    }
  }, [events, reminders, notes, patients, contacts, loading]);

  const addEvent: DataContextValue['addEvent'] = useCallback(async (event) => {
    const newEvent: CalendarEvent = {
      id: uuid(),
      ...withTimestamps(event)
    };
    setEvents((prev) => [...prev, newEvent]);
    if (newEvent.reminderMinutes) {
      await scheduleReminderNotification(newEvent);
    }
    return newEvent;
  }, []);

  const addReminder: DataContextValue['addReminder'] = useCallback(async (reminder) => {
    const newReminder: Reminder = {
      id: uuid(),
      completed: false,
      ...withTimestamps(reminder)
    };
    setReminders((prev) => [...prev, newReminder]);
    await scheduleReminderNotification({
      id: newReminder.id,
      title: newReminder.title,
      description: newReminder.description,
      start: newReminder.due,
      createdAt: newReminder.createdAt,
      updatedAt: newReminder.updatedAt
    });
    return newReminder;
  }, []);

  const toggleReminder: DataContextValue['toggleReminder'] = useCallback(async (id, completed) => {
    setReminders((prev) =>
      prev.map((reminder) =>
        reminder.id === id
          ? { ...reminder, completed, updatedAt: new Date().toISOString() }
          : reminder
      )
    );
    if (completed) {
      await cancelReminderNotification(id);
    }
  }, []);

  const deleteReminder = useCallback(async (id: string) => {
    setReminders((prev) => prev.filter((reminder) => reminder.id !== id));
    await cancelReminderNotification(id);
  }, []);

  const addNote: DataContextValue['addNote'] = useCallback(async (note) => {
    const newNote: MemoryNote = {
      id: uuid(),
      ...withTimestamps(note)
    };
    setNotes((prev) => [...prev, newNote]);
    return newNote;
  }, []);

  const upsertContact: DataContextValue['upsertContact'] = useCallback(async (contact) => {
    const id = contact.id ?? uuid();
    const newContact: Contact = {
      id,
      ...withTimestamps(contact)
    };
    setContacts((prev) => {
      const exists = prev.some((item) => item.id === id);
      if (exists) {
        return prev.map((item) => (item.id === id ? newContact : item));
      }
      return [...prev, newContact];
    });
    return newContact;
  }, []);

  const upsertPatient: DataContextValue['upsertPatient'] = useCallback(async (patient) => {
    const id = patient.id ?? uuid();
    const newPatient: Patient = {
      id,
      contacts: patient.contacts || [],
      ...withTimestamps(patient)
    };
    setPatients((prev) => {
      const exists = prev.some((item) => item.id === id);
      if (exists) {
        return prev.map((item) => (item.id === id ? newPatient : item));
      }
      return [...prev, newPatient];
    });
    return newPatient;
  }, []);

  const value = useMemo(
    () => ({
      events,
      reminders,
      notes,
      patients,
      contacts,
      loading,
      addEvent,
      addReminder,
      toggleReminder,
      addNote,
      upsertContact,
      upsertPatient,
      deleteReminder
    }),
    [
      events,
      reminders,
      notes,
      patients,
      contacts,
      loading,
      addEvent,
      addReminder,
      toggleReminder,
      addNote,
      upsertContact,
      upsertPatient,
      deleteReminder
    ]
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export const useData = (): DataContextValue => useContext(DataContext);
