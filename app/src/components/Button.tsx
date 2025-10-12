import React from 'react';
import { Pressable, PressableProps, Text } from 'react-native';

interface ButtonProps extends PressableProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({ title, variant = 'primary', className, ...rest }) => {
  const base = 'px-6 py-3 rounded-full items-center justify-center shadow-md';
  const variantStyle = {
    primary: 'bg-primary',
    secondary: 'bg-secondary',
    ghost: 'bg-transparent border border-primary'
  }[variant];

  const textClass = variant === 'ghost' ? 'text-primary' : 'text-white';

  return (
    <Pressable accessibilityRole="button" className={`${base} ${variantStyle} ${className ?? ''}`} {...rest}>
      <Text className={`text-base font-semibold ${textClass}`}>{title}</Text>
    </Pressable>
  );
};
