import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  de: {
    translation: {
      welcome: 'Willkommen zurück, {{name}}',
      login_title: 'Anmelden',
      email: 'E-Mail',
      password: 'Passwort',
      sign_in: 'Einloggen',
      language: 'Sprache',
      dashboard: 'Übersicht',
      calendar: 'Kalender',
      patients: 'Patienten',
      add_entry: 'Eintrag hinzufügen',
      settings: 'Einstellungen',
      ai_input_placeholder: 'Beschreibe, was ich für dich planen soll…',
      reminders: 'Erinnerungen',
      notes: 'Notizen',
      today: 'Heute',
      upcoming: 'Bevorstehend',
      patients_search_placeholder: 'Patient suchen…',
      speech_input: 'Spracheingabe',
      google_sync: 'Google Synchronisierung',
      dark_mode: 'Dunkelmodus',
      logout: 'Abmelden',
      add_patient: 'Patient hinzufügen',
      new_patient: 'Neuer Patient',
      room: 'Zimmer',
      notes_label: 'Notizen',
      patient_name: 'Name'
      save: 'Speichern'
    }
  },
  fa: {
    translation: {
      welcome: 'خوش آمدید {{name}}',
      login_title: 'ورود',
      email: 'ایمیل',
      password: 'رمز عبور',
      sign_in: 'ورود',
      language: 'زبان',
      dashboard: 'داشبورد',
      calendar: 'تقویم',
      patients: 'بیماران',
      add_entry: 'افزودن مورد',
      settings: 'تنظیمات',
      ai_input_placeholder: 'بگو چه کاری باید انجام دهم…',
      reminders: 'یادآورها',
      notes: 'یادداشت‌ها',
      today: 'امروز',
      upcoming: 'رویدادهای پیش رو',
      patients_search_placeholder: 'جستجوی بیمار…',
      speech_input: 'ورودی صوتی',
      google_sync: 'همگام‌سازی گوگل',
      dark_mode: 'حالت تاریک',
      logout: 'خروج',
      add_patient: 'افزودن بیمار',
      new_patient: 'بیمار جدید',
      room: 'اتاق',
      notes_label: 'یادداشت‌ها',
      patient_name: 'نام'
      save: 'ذخیره'
    }
  }
};

i18n.use(initReactI18next).init({
  compatibilityJSON: 'v4',
  resources,
  lng: 'de',
  fallbackLng: 'de',
  interpolation: {
    escapeValue: false
  }
});

export default i18n;
