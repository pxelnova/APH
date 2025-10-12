import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuth } from '../context/AuthContext';
import { useLocalization } from '../context/LocalizationContext';
import LoginScreen from '../screens/LoginScreen';
import DashboardScreen from '../screens/DashboardScreen';
import CalendarScreen from '../screens/CalendarScreen';
import PatientsScreen from '../screens/PatientsScreen';
import SettingsScreen from '../screens/SettingsScreen';
import AddEntryScreen from '../screens/AddEntryScreen';
import LanguageScreen from '../screens/LanguageScreen';
import { Text, View, ActivityIndicator } from 'react-native';
import { useTranslation } from 'react-i18next';
import { palette } from '../theme';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  const { t } = useTranslation();
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopWidth: 0,
          paddingBottom: 8,
          paddingTop: 8
        },
        tabBarLabel: ({ children }) => (
          <Text className="text-xs font-semibold text-primary">{children}</Text>
        )
      }}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} options={{ title: t('dashboard') }} />
      <Tab.Screen name="Calendar" component={CalendarScreen} options={{ title: t('calendar') }} />
      <Tab.Screen name="Patients" component={PatientsScreen} options={{ title: t('patients') }} />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ title: t('settings') }} />
    </Tab.Navigator>
  );
};

const LoadingScreen = () => (
  <View className="flex-1 items-center justify-center bg-surface">
    <ActivityIndicator size="large" color="#7C5CFF" />
  </View>
);

const AppNavigator = () => {
  const { token, loading } = useAuth();
  const { darkMode } = useLocalization();
  const theme = {
    ...(darkMode ? DarkTheme : DefaultTheme),
    colors: {
      ...(darkMode ? DarkTheme.colors : DefaultTheme.colors),
      primary: palette.primary,
      background: darkMode ? '#0B0B0F' : '#F6F2FF'
    }
  };
  const linking = {
    prefixes: ['apha://'],
    config: {
      screens: {
        Dashboard: 'dashboard'
      }
    }
  };

  if (loading) {
    return (
      <NavigationContainer theme={theme}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Loading" component={LoadingScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    );
  }

  return (
    <NavigationContainer
      theme={theme}
      linking={linking}
    >
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!token ? (
          <>
            <Stack.Screen name="Language" component={LanguageScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="Main" component={TabNavigator} />
            <Stack.Screen
              name="AddEntry"
              component={AddEntryScreen}
              options={{ presentation: 'modal' }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
