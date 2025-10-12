export type Language = 'de' | 'fa';

export type IntentAction =
  | 'CREATE_EVENT'
  | 'REMINDER'
  | 'UPDATE_CONTACT'
  | 'MEMORY_NOTE'
  | 'UNKNOWN';

export interface BaseItem {
  id: string;
  title: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CalendarEvent extends BaseItem {
  start: string;
  end?: string;
  patientId?: string;
  location?: string;
  reminderMinutes?: number;
}

export interface Reminder extends BaseItem {
  due: string;
  completed: boolean;
}

export interface MemoryNote extends BaseItem {
  patientId?: string;
  tags?: string[];
}

export interface Contact extends BaseItem {
  phone?: string;
  email?: string;
  relation?: string;
  patientId?: string;
}

export interface Patient extends BaseItem {
  room?: string;
  age?: number;
  notes?: string;
  contacts?: Contact[];
}

export interface AIActionResult {
  action: IntentAction;
  confidence: number;
  payload?: Partial<CalendarEvent & Reminder & MemoryNote & Contact> & {
    dateText?: string;
    patientName?: string;
  };
  explanation: string;
}

export interface AuthState {
  token: string | null;
  expiresAt: string | null;
  user?: {
    id: string;
    name: string;
    email: string;
    locale: Language;
  };
}

export interface DashboardSummary {
  upcomingEvents: CalendarEvent[];
  reminders: Reminder[];
  notes: MemoryNote[];
}

export interface SettingsState {
  language: Language;
  darkMode: boolean;
  googleSync: boolean;
  speechInput: boolean;
}
