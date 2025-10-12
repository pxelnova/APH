import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CalendarEvent } from '../types';

const NOTIFICATION_MAP_KEY = 'APH_NOTIFICATION_MAP';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false
  })
});

export const requestNotificationPermissions = async () => {
  const { status } = await Notifications.requestPermissionsAsync();
  if (status !== 'granted') {
    throw new Error('Notification permission denied');
  }
};

export const scheduleReminderNotification = async (event: Pick<CalendarEvent, 'id' | 'title' | 'description' | 'start'>) => {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('reminders', {
      name: 'Reminders',
      importance: Notifications.AndroidImportance.HIGH,
      sound: 'default'
    });
  }

  const trigger = new Date(event.start);
  if (Number.isNaN(trigger.getTime())) return;

  const notificationId = await Notifications.scheduleNotificationAsync({
    content: {
      title: event.title,
      body: event.description,
      sound: 'default'
    },
    trigger
  });

  const raw = (await AsyncStorage.getItem(NOTIFICATION_MAP_KEY)) ?? '{}';
  const map = JSON.parse(raw);
  map[event.id] = notificationId;
  await AsyncStorage.setItem(NOTIFICATION_MAP_KEY, JSON.stringify(map));
};

export const cancelReminderNotification = async (id: string) => {
  try {
    const raw = (await AsyncStorage.getItem(NOTIFICATION_MAP_KEY)) ?? '{}';
    const map = JSON.parse(raw);
    const notificationId = map[id];
    if (notificationId) {
      await Notifications.cancelScheduledNotificationAsync(notificationId);
      delete map[id];
      await AsyncStorage.setItem(NOTIFICATION_MAP_KEY, JSON.stringify(map));
    }
  } catch (error) {
    console.warn('Failed to cancel notification', error);
  }
};
