import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthState, Language } from '../types';
import { api } from '../services/api';

interface AuthContextProps extends AuthState {
  loading: boolean;
  login: (email: string, password: string, language: Language) => Promise<void>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const defaultState: AuthContextProps = {
  token: null,
  expiresAt: null,
  user: undefined,
  loading: true,
  login: async () => undefined,
  logout: async () => undefined,
  refreshProfile: async () => undefined
};

const STORAGE_KEY = 'APH_AUTH_STATE_V1';

const AuthContext = createContext<AuthContextProps>(defaultState);

export const AuthProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [state, setState] = useState<AuthState>({ token: null, expiresAt: null });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const value = await AsyncStorage.getItem(STORAGE_KEY);
        if (value) {
          const parsed: AuthState = JSON.parse(value);
          setState(parsed);
        }
      } catch (error) {
        console.error('Failed to restore auth state', error);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  useEffect(() => {
    if (!loading) {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch((error) =>
        console.error('Failed to persist auth state', error)
      );
    }
  }, [state, loading]);

  const login = useCallback(async (email: string, password: string, language: Language) => {
    setLoading(true);
    try {
      const response = await api.post('/auth/login', { email, password, language });
      setState({
        token: response.data.token,
        expiresAt: response.data.expiresAt,
        user: response.data.user
      });
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    setState({ token: null, expiresAt: null, user: undefined });
    await AsyncStorage.multiRemove([STORAGE_KEY, 'APH_DATA_STATE_V1']);
  }, []);

  const refreshProfile = useCallback(async () => {
    if (!state.token) return;
    const response = await api.get('/auth/me');
    setState((prev) => ({ ...prev, user: response.data }));
  }, [state.token]);

  const value = useMemo(
    () => ({
      ...state,
      loading,
      login,
      logout,
      refreshProfile
    }),
    [state, loading, login, logout, refreshProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextProps => useContext(AuthContext);
