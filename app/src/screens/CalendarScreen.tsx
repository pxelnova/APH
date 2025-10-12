import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { CalendarStrip } from '../components/CalendarStrip';
import { useData } from '../context/DataContext';
import { format } from 'date-fns';
import { de, faIR } from 'date-fns/locale';
import { useLocalization } from '../context/LocalizationContext';
import { formatDate } from '../services/dateUtils';

const CalendarScreen: React.FC = () => {
  const [selectedDate, setSelectedDate] = React.useState(new Date());
  const { events } = useData();
  const { language } = useLocalization();

  const filteredEvents = events.filter(
    (event) => new Date(event.start).toDateString() === selectedDate.toDateString()
  );

  return (
    <View className="flex-1 bg-surface px-4 pt-12">
      <Text className="text-3xl font-bold text-primary">{format(selectedDate, 'MMMM dd', { locale: language === 'de' ? de : faIR })}</Text>
      <CalendarStrip selectedDate={selectedDate} onSelect={setSelectedDate} language={language} />
      <ScrollView className="mt-6">
        {filteredEvents.length === 0 ? (
          <Text className="text-gray-500">Keine Termine für diesen Tag / برنامه‌ای وجود ندارد</Text>
        ) : (
          filteredEvents.map((event) => (
            <View key={event.id} className="mb-4 rounded-2xl bg-white p-5 shadow">
              <Text className="text-lg font-semibold text-primary">{event.title}</Text>
              {event.description ? (
                <Text className="text-sm text-gray-600">{event.description}</Text>
              ) : null}
              <Text className="mt-1 text-sm text-gray-500">{formatDate(event.start, language)}</Text>
              {event.location ? (
                <Text className="text-sm text-gray-500">{event.location}</Text>
              ) : null}
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
};

export default CalendarScreen;
