import React from 'react';
import { View, Text, TextInput, ScrollView } from 'react-native';
import { useData } from '../context/DataContext';
import { useTranslation } from 'react-i18next';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { useForm, Controller } from 'react-hook-form';

interface PatientForm {
  name: string;
  room?: string;
  notes?: string;
}

const PatientsScreen: React.FC = () => {
  const { patients, upsertPatient } = useData();
  const { t } = useTranslation();
  const [query, setQuery] = React.useState('');
  const [modalVisible, setModalVisible] = React.useState(false);
  const { control, handleSubmit, reset } = useForm<PatientForm>({ defaultValues: { name: '' } });

  const filtered = React.useMemo(() => {
    const normalized = query.toLowerCase();
    return patients.filter((patient) => patient.title.toLowerCase().includes(normalized));
  }, [patients, query]);

  const onSubmit = handleSubmit(async (data) => {
    await upsertPatient({
      title: data.name,
      room: data.room,
      notes: data.notes,
      description: data.notes
    });
    reset();
    setModalVisible(false);
  });

  return (
    <View className="flex-1 bg-surface px-5 pt-12">
      <Text className="text-3xl font-bold text-primary">{t('patients')}</Text>
      <TextInput
        placeholder={t('patients_search_placeholder')}
        className="mt-4 rounded-2xl border border-primary/20 bg-white px-4 py-3"
        value={query}
        onChangeText={setQuery}
      />
      <ScrollView className="mt-6">
        {filtered.map((patient) => (
          <View key={patient.id} className="mb-4 rounded-2xl bg-white p-5 shadow">
            <Text className="text-lg font-semibold text-primary">{patient.title}</Text>
            {patient.room ? <Text className="text-sm text-gray-500">{patient.room}</Text> : null}
            {patient.notes ? <Text className="text-sm text-gray-600">{patient.notes}</Text> : null}
          </View>
        ))}
        {filtered.length === 0 ? (
          <Text className="text-center text-gray-500">Keine Ergebnisse / نتیجه‌ای یافت نشد</Text>
        ) : null}
      </ScrollView>
      <Button title={t('add_patient')} onPress={() => setModalVisible(true)} className="mb-8" />
      <Modal visible={modalVisible} title={t('new_patient')} onClose={() => setModalVisible(false)}>
        <Controller
          control={control}
          name="name"
          rules={{ required: true }}
          render={({ field: { onChange, value } }) => (
            <TextInput
              placeholder={t('patient_name')}
              className="mb-3 rounded-2xl border border-primary/20 px-4 py-3"
              value={value}
              onChangeText={onChange}
            />
          )}
        />
        <Controller
          control={control}
          name="room"
          render={({ field: { onChange, value } }) => (
            <TextInput
              placeholder={t('room')}
              className="mb-3 rounded-2xl border border-primary/20 px-4 py-3"
              value={value}
              onChangeText={onChange}
            />
          )}
        />
        <Controller
          control={control}
          name="notes"
          render={({ field: { onChange, value } }) => (
            <TextInput
              placeholder={t('notes_label')}
              className="mb-4 rounded-2xl border border-primary/20 px-4 py-3"
              value={value}
              onChangeText={onChange}
              multiline
            />
          )}
        />
        <Button title={t('save')} onPress={onSubmit} />
      </Modal>
    </View>
  );
};

export default PatientsScreen;
