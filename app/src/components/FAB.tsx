import React from 'react';
import { Pressable, Text } from 'react-native';

interface FABProps {
  icon?: string;
  label?: string;
  onPress: () => void;
}

export const FAB: React.FC<FABProps> = ({ icon = '+', label, onPress }) => (
  <Pressable
    className="absolute bottom-8 right-6 flex-row items-center rounded-full bg-primary px-6 py-3 shadow-xl shadow-primary/40"
    accessibilityRole="button"
    onPress={onPress}
  >
    <Text className="text-2xl font-bold text-white mr-2">{icon}</Text>
    {label ? <Text className="text-white font-semibold">{label}</Text> : null}
  </Pressable>
);
