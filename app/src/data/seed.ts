import { Patient, Reminder } from '../types';

export const seedPatients: Patient[] = [
  {
    id: 'seed-anna-mueller',
    title: 'Anna Müller',
    room: 'Zimmer 204',
    notes: 'Diabetikerin, tägliche Insulinkontrolle',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'seed-sara-rezai',
    title: 'سارا رضایی',
    room: 'اتاق 12',
    notes: 'فشار خون بالا، کنترل روزانه',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

export const seedReminders: Reminder[] = [
  {
    id: 'seed-reminder-1',
    title: 'Medikamentenkontrolle Frau Müller',
    description: 'Insulin 8 Einheiten vor dem Frühstück',
    due: new Date(Date.now() + 3600 * 1000).toISOString(),
    completed: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];
