import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { addDays, format } from 'date-fns';
import { de, faIR } from 'date-fns/locale';

interface CalendarStripProps {
  selectedDate: Date;
  onSelect: (date: Date) => void;
  language?: 'de' | 'fa';
}

export const CalendarStrip: React.FC<CalendarStripProps> = ({ selectedDate, onSelect, language = 'de' }) => {
  const days = React.useMemo(() => {
    const start = addDays(new Date(), -3);
    return Array.from({ length: 14 }, (_, i) => addDays(start, i));
  }, []);

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-4">
      {days.map((day) => {
        const isSelected = day.toDateString() === selectedDate.toDateString();
        return (
          <View key={day.toISOString()} className="mr-3">
            <Text
              accessibilityRole="button"
              onPress={() => onSelect(day)}
              className={`rounded-2xl px-4 py-3 text-center text-sm font-semibold ${
                isSelected ? 'bg-primary text-white' : 'bg-white text-black shadow'
              }`}
            >
              {format(day, 'EEE dd', { locale: language === 'de' ? de : faIR })}
            </Text>
          </View>
        );
      })}
    </ScrollView>
  );
};
