import React from 'react';
import { View, Text, Switch } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useLocalization } from '../context/LocalizationContext';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';

const SettingsScreen: React.FC = () => {
  const { t } = useTranslation();
  const { darkMode, toggleDarkMode, googleSync, toggleGoogleSync, speechInput, toggleSpeechInput } =
    useLocalization();
  const { logout } = useAuth();

  return (
    <View className="flex-1 bg-surface px-5 pt-12">
      <Text className="text-3xl font-bold text-primary">{t('settings')}</Text>
      <View className="mt-6 rounded-3xl bg-white p-5 shadow">
        <View className="mb-5 flex-row items-center justify-between">
          <Text className="text-base text-black">{t('dark_mode')}</Text>
          <Switch value={darkMode} onValueChange={() => toggleDarkMode()} />
        </View>
        <View className="mb-5 flex-row items-center justify-between">
          <Text className="text-base text-black">{t('google_sync')}</Text>
          <Switch value={googleSync} onValueChange={() => toggleGoogleSync()} />
        </View>
        <View className="flex-row items-center justify-between">
          <Text className="text-base text-black">{t('speech_input')}</Text>
          <Switch value={speechInput} onValueChange={() => toggleSpeechInput()} />
        </View>
      </View>
      <Button title={t('logout')} onPress={logout} className="mt-12" variant="ghost" />
    </View>
  );
};

export default SettingsScreen;
