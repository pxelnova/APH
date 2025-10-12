import React from 'react';
import { View, ViewProps } from 'react-native';

interface CardProps extends ViewProps {
  className?: string;
}

export const Card: React.FC<CardProps> = ({ className, children, ...rest }) => (
  <View
    className={`bg-white rounded-3xl p-5 shadow-lg shadow-primary/10 border border-white/40 ${className ?? ''}`}
    {...rest}
  >
    {children}
  </View>
);
