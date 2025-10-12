import React from 'react';
import { View, Text, TextInput, ScrollView, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Button } from '../components/Button';
import { analyzeInput } from '../services/aiEngine';
import { useLocalization } from '../context/LocalizationContext';
import { useData } from '../context/DataContext';
import { IntentAction } from '../types';
import * as Speech from 'expo-speech';

const AddEntryScreen: React.FC = () => {
  const [input, setInput] = React.useState('');
  const [analysis, setAnalysis] = React.useState<ReturnType<typeof analyzeInput> | null>(null);
  const [processing, setProcessing] = React.useState(false);
  const navigation = useNavigation();
  const { language, speechInput } = useLocalization();
  const { addEvent, addReminder, addNote, upsertContact, patients, upsertPatient } = useData();

  const handleAnalyze = () => {
    const result = analyzeInput(input, language);
    setAnalysis(result);
    if (speechInput) {
      try {
        Speech.speak(result.explanation, { language: language === 'de' ? 'de-DE' : 'fa-IR' });
      } catch (error) {
        console.warn('Speech synthesis failed', error);
      }
    }
  };

  const ensurePatient = async (patientName?: string) => {
    if (!patientName) return undefined;
    const existing = patients.find((patient) => patient.title.toLowerCase() === patientName.toLowerCase());
    if (existing) return existing.id;
    const created = await upsertPatient({ title: patientName, description: '', notes: '' });
    return created.id;
  };

  const handleConfirm = async () => {
    if (!analysis) return;
    setProcessing(true);
    try {
      const patientName = typeof analysis.payload?.patientName === 'string' ? analysis.payload?.patientName : undefined;
      const patientId = await ensurePatient(patientName);
      const description = typeof analysis.payload?.description === 'string' ? analysis.payload?.description : input;

      switch (analysis.action as IntentAction) {
        case 'CREATE_EVENT':
          await addEvent({
            title: (analysis.payload?.title as string) ?? input,
            description,
            start: (analysis.payload?.start as string) ?? new Date().toISOString(),
            patientId: patientId,
            location: analysis.payload?.location as string | undefined,
            reminderMinutes: 30
          });
          break;
        case 'REMINDER':
          await addReminder({
            title: (analysis.payload?.title as string) ?? input,
            description,
            due: (analysis.payload?.due as string) ?? new Date().toISOString(),
            completed: false
          });
          break;
        case 'MEMORY_NOTE':
          await addNote({
            title: (analysis.payload?.title as string) ?? input,
            description,
            patientId
          });
          break;
        case 'UPDATE_CONTACT':
          await upsertContact({
            title: (analysis.payload?.title as string) ?? input,
            description,
            phone: analysis.payload?.phone as string | undefined,
            patientId
          });
          break;
        default:
          Alert.alert('Hinweis', 'Aktion konnte nicht erkannt werden.');
          setProcessing(false);
          return;
      }
      Alert.alert('Erfolg', analysis.explanation);
      navigation.goBack();
    } catch (error) {
      console.error(error);
      Alert.alert('Fehler', 'Aktion konnte nicht gespeichert werden.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-surface px-5 pt-12">
      <Text className="text-3xl font-bold text-primary">AI Planner</Text>
      <Text className="mt-2 text-base text-gray-600">Formuliere deinen Auftrag auf Deutsch oder Persisch.</Text>
      <TextInput
        className="mt-6 min-h-[160px] rounded-3xl border border-primary/30 bg-white p-5 text-base"
        multiline
        placeholder="z.B. Morgen 8 Uhr Termin bei Frau Schneider im Zimmer 12"
        value={input}
        onChangeText={setInput}
      />
      <Button title="Analysieren" onPress={handleAnalyze} className="mt-6" disabled={!input} />
      {analysis ? (
        <View className="mt-8 rounded-3xl bg-white p-5 shadow">
          <Text className="text-lg font-semibold text-primary">Aktion: {analysis.action}</Text>
          <Text className="mt-2 text-sm text-gray-600">{analysis.explanation}</Text>
          <Text className="mt-2 text-xs text-gray-400">Confidence: {Math.round(analysis.confidence * 100)}%</Text>
          <Button
            title="Bestätigen"
            onPress={handleConfirm}
            className="mt-4"
            disabled={processing || analysis.action === 'UNKNOWN'}
          />
        </View>
      ) : null}
    </ScrollView>
  );
};

export default AddEntryScreen;
