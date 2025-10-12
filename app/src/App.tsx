import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigator from './navigation';
import { AuthProvider } from './context/AuthContext';
import { LocalizationProvider } from './context/LocalizationContext';
import { DataProvider } from './context/DataContext';
import { requestNotificationPermissions } from './services/notifications';
import '../global.css';
import '../i18n';

const App = () => {
  React.useEffect(() => {
    requestNotificationPermissions().catch((error) => console.warn('Notification permission', error));
  }, []);
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <LocalizationProvider>
        <AuthProvider>
          <DataProvider>
            <SafeAreaProvider>
              <StatusBar style="light" />
              <AppNavigator />
            </SafeAreaProvider>
          </DataProvider>
        </AuthProvider>
      </LocalizationProvider>
    </GestureHandlerRootView>
  );
};

export default App;
