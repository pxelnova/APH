import React from 'react';
import { TextInput, TextInputProps, View, Text } from 'react-native';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  className?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, className, ...rest }) => (
  <View className="mb-4">
    {label ? <Text className="mb-2 text-sm text-gray-600 dark:text-gray-200">{label}</Text> : null}
    <TextInput
      className={`rounded-2xl border border-primary/20 bg-white px-4 py-3 text-base text-black dark:bg-gray-800 dark:text-white ${className ?? ''}`}
      placeholderTextColor="#9CA3AF"
      {...rest}
    />
    {error ? <Text className="mt-1 text-xs text-red-500">{error}</Text> : null}
  </View>
);
