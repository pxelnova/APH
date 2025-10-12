import React from 'react';
import { Pressable, Text } from 'react-native';

interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
}

export const Chip: React.FC<ChipProps> = ({ label, selected, onPress }) => (
  <Pressable
    className={`mr-3 mb-3 flex-row items-center rounded-full border px-4 py-2 ${selected ? 'bg-primary border-primary' : 'border-primary/40 bg-white'}`}
    onPress={onPress}
  >
    <Text className={`${selected ? 'text-white' : 'text-primary'} text-sm font-medium`}>{label}</Text>
  </Pressable>
);
