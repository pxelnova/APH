import { format, isToday, isTomorrow, parseISO } from 'date-fns';
import { de, faIR } from 'date-fns/locale';
import { Language } from '../types';

export const formatDate = (isoDate: string, language: Language) => {
  const date = parseISO(isoDate);
  const locale = language === 'de' ? de : faIR;

  if (isToday(date)) {
    return language === 'de' ? 'Heute' : 'امروز';
  }

  if (isTomorrow(date)) {
    return language === 'de' ? 'Morgen' : 'فردا';
  }

  return format(date, 'PPPP p', { locale });
};
