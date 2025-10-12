import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Card } from '../components/Card';
import { FAB } from '../components/FAB';
import { useNavigation } from '@react-navigation/native';
import { formatDate } from '../services/dateUtils';
import { useLocalization } from '../context/LocalizationContext';

const DashboardScreen: React.FC = () => {
  const { user } = useAuth();
  const { t } = useTranslation();
  const { reminders, events, notes } = useData();
  const navigation = useNavigation();
  const { language } = useLocalization();

  const upcomingEvents = React.useMemo(() =>
    events
      .filter((event) => new Date(event.start) >= new Date())
      .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime())
      .slice(0, 5),
  [events]);

  const pendingReminders = React.useMemo(() => reminders.filter((reminder) => !reminder.completed), [reminders]);

  return (
    <View className="flex-1 bg-surface">
      <ScrollView className="px-5 pt-12">
        <Text className="text-3xl font-bold text-primary">{t('welcome', { name: user?.name ?? 'Nurse' })}</Text>
        <Text className="mt-2 text-base text-gray-600">{t('today')}</Text>

        <Card className="mt-6">
          <Text className="mb-3 text-lg font-semibold text-black">{t('upcoming')}</Text>
          {upcomingEvents.length === 0 ? (
            <Text className="text-sm text-gray-500">Keine Termine / رویدادی وجود ندارد</Text>
          ) : (
            upcomingEvents.map((event) => (
              <View key={event.id} className="mb-4">
                <Text className="text-base font-semibold text-primary">{event.title}</Text>
                <Text className="text-sm text-gray-600">{formatDate(event.start, language)}</Text>
                {event.patientId ? (
                  <Text className="text-sm text-gray-500">#{event.patientId}</Text>
                ) : null}
              </View>
            ))
          )}
        </Card>

        <Card className="mt-6">
          <Text className="mb-3 text-lg font-semibold text-black">{t('reminders')}</Text>
          {pendingReminders.length === 0 ? (
            <Text className="text-sm text-gray-500">Alles erledigt! / همه چیز انجام شد</Text>
          ) : (
            pendingReminders.map((reminder) => (
              <View key={reminder.id} className="mb-4">
                <Text className="text-base font-semibold text-primary">{reminder.title}</Text>
                <Text className="text-sm text-gray-600">{formatDate(reminder.due, language)}</Text>
              </View>
            ))
          )}
        </Card>

        <Card className="mt-6 mb-24">
          <Text className="mb-3 text-lg font-semibold text-black">{t('notes')}</Text>
          {notes.length === 0 ? (
            <Text className="text-sm text-gray-500">Noch keine Notizen / یادداشتی وجود ندارد</Text>
          ) : (
            notes.slice(0, 3).map((note) => (
              <View key={note.id} className="mb-4">
                <Text className="text-base font-semibold text-primary">{note.title}</Text>
                <Text className="text-sm text-gray-600">{note.description}</Text>
              </View>
            ))
          )}
        </Card>
      </ScrollView>
      <FAB label={t('add_entry')} onPress={() => navigation.navigate('AddEntry' as never)} />
    </View>
  );
};

export default DashboardScreen;
