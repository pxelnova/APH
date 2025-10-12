import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL || 'http://localhost:4000'
});

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('APH_AUTH_STATE_V1');
  if (token) {
    try {
      const parsed = JSON.parse(token);
      if (parsed?.token) {
        config.headers = {
          ...config.headers,
          Authorization: `Bearer ${parsed.token}`
        };
      }
    } catch (error) {
      console.warn('Unable to parse auth token', error);
    }
  }
  return config;
});

export { api };
