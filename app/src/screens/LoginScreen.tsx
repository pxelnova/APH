import React from 'react';
import { View, Text, Alert } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { useAuth } from '../context/AuthContext';
import { useLocalization } from '../context/LocalizationContext';
import { useTranslation } from 'react-i18next';

interface LoginForm {
  email: string;
  password: string;
}

const schema = yup.object({
  email: yup.string().email().required(),
  password: yup.string().min(6).required()
});

const LoginScreen: React.FC = () => {
  const { login, loading } = useAuth();
  const { language } = useLocalization();
  const { control, handleSubmit } = useForm<LoginForm>({ resolver: yupResolver(schema) });
  const { t } = useTranslation();

  const onSubmit = handleSubmit(async (data) => {
    try {
      await login(data.email, data.password, language);
    } catch (error) {
      console.error(error);
      Alert.alert('Login', 'Login fehlgeschlagen / ورود ناموفق بود');
    }
  });

  return (
    <View className="flex-1 justify-center bg-surface p-8">
      <Text className="mb-2 text-4xl font-bold text-primary">{t('login_title')}</Text>
      <Text className="mb-8 text-base text-gray-600">APH Assistant Hamburg</Text>
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <Input
            label={t('email')}
            keyboardType="email-address"
            autoCapitalize="none"
            value={value}
            onChangeText={onChange}
            error={error?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <Input
            label={t('password')}
            secureTextEntry
            value={value}
            onChangeText={onChange}
            error={error?.message}
          />
        )}
      />
      <Button title={t('sign_in')} onPress={onSubmit} disabled={loading} className="mt-4" />
    </View>
  );
};

export default LoginScreen;
