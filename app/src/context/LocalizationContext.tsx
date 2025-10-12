import React, { createContext, useContext, useMemo, useState } from 'react';
import { I18nManager } from 'react-native';
import * as Localization from 'expo-localization';
import { Language, SettingsState } from '../types';
import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n from '../i18n';

interface LocalizationContextProps extends SettingsState {
  setLanguage: (language: Language) => Promise<void>;
  toggleDarkMode: () => Promise<void>;
  toggleGoogleSync: () => Promise<void>;
  toggleSpeechInput: () => Promise<void>;
}

const STORAGE_KEY = 'APH_SETTINGS_STATE_V1';

const defaultLanguage: Language =
  (Localization.locale.startsWith('fa') ? 'fa' : 'de') as Language;

const defaultState: SettingsState = {
  language: defaultLanguage,
  darkMode: false,
  googleSync: false,
  speechInput: false
};

const LocalizationContext = createContext<LocalizationContextProps>({
  ...defaultState,
  setLanguage: async () => undefined,
  toggleDarkMode: async () => undefined,
  toggleGoogleSync: async () => undefined,
  toggleSpeechInput: async () => undefined
});

export const LocalizationProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [settings, setSettings] = useState<SettingsState>(defaultState);

  React.useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed: SettingsState = JSON.parse(stored);
          setSettings(parsed);
          i18n.changeLanguage(parsed.language);
          I18nManager.allowRTL(parsed.language === 'fa');
          I18nManager.forceRTL(parsed.language === 'fa');
        }
      } catch (error) {
        console.error('Failed to load settings', error);
      }
    })();
  }, []);

  React.useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(settings)).catch((error) =>
      console.error('Failed to persist settings', error)
    );
  }, [settings]);

  const setLanguage = async (language: Language) => {
    await i18n.changeLanguage(language);
    I18nManager.allowRTL(language === 'fa');
    I18nManager.forceRTL(language === 'fa');
    setSettings((prev) => ({ ...prev, language }));
  };

  const toggleDarkMode = async () =>
    setSettings((prev) => ({ ...prev, darkMode: !prev.darkMode }));

  const toggleGoogleSync = async () =>
    setSettings((prev) => ({ ...prev, googleSync: !prev.googleSync }));

  const toggleSpeechInput = async () =>
    setSettings((prev) => ({ ...prev, speechInput: !prev.speechInput }));

  const value = useMemo(
    () => ({
      ...settings,
      setLanguage,
      toggleDarkMode,
      toggleGoogleSync,
      toggleSpeechInput
    }),
    [settings]
  );

  return <LocalizationContext.Provider value={value}>{children}</LocalizationContext.Provider>;
};

export const useLocalization = () => useContext(LocalizationContext);
