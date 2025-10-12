import * as chrono from 'chrono-node';
import { AIActionResult, IntentAction, Language } from '../types';

const eventKeywords = {
  de: /(termin|arzt|besuch|geburtstag|runde|treffen|einsatz)/i,
  fa: /(قرار|ویزیت|ملاقات|تولد|شیفت|بیمار)/i
};

const reminderKeywords = {
  de: /(erinnere|erinnerung|medikament|tablette|kontrolliere|check)/i,
  fa: /(یادآوری|یادآور|یادم|دارو|قرص|کنترل)/i
};

const noteKeywords = {
  de: /(notiz|merke|aufzeichnen|dokumentiere|vermerken)/i,
  fa: /(یادداشت|بنویس|ثبت|یادداشت کن|ذخیره)/i
};

const contactKeywords = {
  de: /(kontakt|telefon|nummer|anrufen|pflegekontakt)/i,
  fa: /(تماس|شماره|تلفن|ارتباط)/i
};

const patientExtractor = {
  de: /für\s+([A-ZÄÖÜ][\wäöüß]+(?:\s+[A-ZÄÖÜ][\wäöüß]+)*)/i,
  fa: /برای\s+([\u0600-\u06FF\s]+)/i
};

const locationExtractor = {
  de: /in\s+(zimmer\s+\d+|raum\s+\d+|[A-ZÄÖÜ][\wäöüß]+)/i,
  fa: /در\s+(اتاق\s+\d+|بخش\s+\S+)/i
};

const medicationExtractor = /(medikament|دارو)\s*(?<medName>[\w\u0600-\u06FF]+)/i;
const phoneExtractor = /(\+?\d[\d\s-]{5,})/;

const chronoLocales: Record<Language, chrono.Chrono> = {
  de: chrono.de.casual,
  fa: chrono.casual
};

const guessAction = (text: string, lang: Language): IntentAction => {
  if (eventKeywords[lang].test(text)) return 'CREATE_EVENT';
  if (reminderKeywords[lang].test(text)) return 'REMINDER';
  if (contactKeywords[lang].test(text)) return 'UPDATE_CONTACT';
  if (noteKeywords[lang].test(text)) return 'MEMORY_NOTE';
  return 'UNKNOWN';
};

const extractDate = (text: string, lang: Language) => {
  try {
    const parser = chronoLocales[lang] ?? chrono.casual;
    const result = parser.parse(text, new Date(), { forwardDate: true })[0];
    if (result) {
      return {
        date: result.start?.date(),
        text: result.text
      };
    }
  } catch (error) {
    console.warn('Failed to parse date', error);
  }
  return undefined;
};

const cleanText = (text: string) => text.trim().replace(/\s+/g, ' ');

export const analyzeInput = (input: string, language: Language): AIActionResult => {
  const text = cleanText(input);
  if (!text) {
    return {
      action: 'UNKNOWN',
      confidence: 0,
      explanation: 'Keine Eingabe erkannt / متنی وارد نشده است.'
    };
  }

  const action = guessAction(text, language);
  let confidence = action === 'UNKNOWN' ? 0.35 : 0.7;
  const payload: AIActionResult['payload'] = {};

  const dateMatch = extractDate(text, language);
  if (dateMatch?.date) {
    payload.start = dateMatch.date.toISOString();
    payload.due = dateMatch.date.toISOString();
    payload.dateText = dateMatch.text;
    confidence += 0.1;
  }

  const patientMatch = patientExtractor[language]?.exec(text);
  if (patientMatch) {
    payload.patientName = patientMatch[1].trim();
    confidence += 0.05;
  }

  const locationMatch = locationExtractor[language]?.exec(text);
  if (locationMatch) {
    payload.location = locationMatch[1];
  }

  const medicationMatch = medicationExtractor.exec(text);
  if (medicationMatch && medicationMatch.groups?.medName) {
    payload.title = `Medikament: ${medicationMatch.groups.medName}`;
    confidence += 0.05;
  }

  if (action === 'UPDATE_CONTACT') {
    const phoneMatch = phoneExtractor.exec(text);
    if (phoneMatch) {
      payload.phone = phoneMatch[0].replace(/\s+/g, '');
      confidence += 0.05;
    }
  }

  if (!payload.title) {
    const firstSentence = text.split(/[.!؟!?]/)[0];
    payload.title = firstSentence.substring(0, 60);
  }

  if (action === 'CREATE_EVENT' && payload.patientName) {
    payload.title = `${language === 'de' ? 'Termin' : 'قرار'} ${language === 'de' ? 'für' : 'برای'} ${payload.patientName}`;
  }

  if (action === 'UPDATE_CONTACT' && payload.patientName) {
    payload.title = `${language === 'de' ? 'Kontakt' : 'تماس'} ${payload.patientName}`;
  }

  const explanationPieces: string[] = [];

  switch (action) {
    case 'CREATE_EVENT':
      explanationPieces.push(language === 'de' ? 'Termin erkannt.' : 'رویداد تشخیص داده شد.');
      break;
    case 'REMINDER':
      explanationPieces.push(language === 'de' ? 'Erinnerung geplant.' : 'یادآور تنظیم شد.');
      break;
    case 'UPDATE_CONTACT':
      explanationPieces.push(language === 'de' ? 'Kontaktverwaltung.' : 'بروزرسانی مخاطب.');
      break;
    case 'MEMORY_NOTE':
      explanationPieces.push(language === 'de' ? 'Notiz gespeichert.' : 'یادداشت ثبت شد.');
      break;
    default:
      explanationPieces.push(language === 'de' ? 'Aktion unklar.' : 'دستور مشخص نیست.');
  }

  if (payload.patientName) {
    explanationPieces.push(
      language === 'de'
        ? `Patient: ${payload.patientName}`
        : `بیمار: ${payload.patientName as string}`
    );
  }

  if (payload.dateText) {
    explanationPieces.push(
      language === 'de'
        ? `Zeitfenster: ${payload.dateText}`
        : `زمان: ${payload.dateText as string}`
    );
  }

  return {
    action,
    confidence: Math.min(confidence, 0.95),
    payload,
    explanation: explanationPieces.join(' ')
  };
};
