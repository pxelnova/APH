import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useLocalization } from '../context/LocalizationContext';
import { Language } from '../types';

const LanguageScreen: React.FC = () => {
  const { setLanguage, language } = useLocalization();
  const navigation = useNavigation();

  const handleSelect = async (lang: Language) => {
    await setLanguage(lang);
    navigation.navigate('Login' as never);
  };

  return (
    <View className="flex-1 items-center justify-center bg-surface p-6">
      <Text className="mb-6 text-3xl font-bold text-primary">APH Assistant</Text>
      <Text className="mb-10 text-base text-gray-600">Choose your language / زبان را انتخاب کنید</Text>
      <Pressable
        className={`w-full rounded-2xl border px-6 py-4 ${language === 'de' ? 'bg-primary' : 'bg-white'} mb-4`}
        onPress={() => handleSelect('de')}
      >
        <Text className={`text-center text-lg font-semibold ${language === 'de' ? 'text-white' : 'text-primary'}`}>
          Deutsch
        </Text>
      </Pressable>
      <Pressable
        className={`w-full rounded-2xl border px-6 py-4 ${language === 'fa' ? 'bg-primary' : 'bg-white'}`}
        onPress={() => handleSelect('fa')}
      >
        <Text className={`text-center text-lg font-semibold ${language === 'fa' ? 'text-white' : 'text-primary'}`}>
          فارسی
        </Text>
      </Pressable>
    </View>
  );
};

export default LanguageScreen;
