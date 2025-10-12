import React from 'react';
import { Modal as RNModal, View, Text, Pressable } from 'react-native';

interface ModalProps {
  visible: boolean;
  title: string;
  onClose: () => void;
}

export const Modal: React.FC<React.PropsWithChildren<ModalProps>> = ({ visible, title, onClose, children }) => (
  <RNModal animationType="slide" transparent visible={visible} onRequestClose={onClose}>
    <View className="flex-1 items-center justify-end bg-black/40">
      <View className="w-full rounded-t-3xl bg-white p-6">
        <View className="mb-4 flex-row items-center justify-between">
          <Text className="text-lg font-semibold text-black">{title}</Text>
          <Pressable accessibilityRole="button" onPress={onClose}>
            <Text className="text-primary">×</Text>
          </Pressable>
        </View>
        {children}
      </View>
    </View>
  </RNModal>
);
