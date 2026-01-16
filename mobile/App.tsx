import React, { useState, useCallback, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { View, ActivityIndicator } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { store, persistor } from '@/store';
import { ThemeProvider } from '@/theme';
import { RootNavigator } from '@/navigation';
import { ThemeMode } from '@/types/settings';

function AppContent() {
  const [themeMode, setThemeMode] = useState<ThemeMode>('system');

  // Load theme preference from store after hydration
  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      const state = store.getState();
      if (state.settings?.theme && state.settings.theme !== themeMode) {
        setThemeMode(state.settings.theme);
      }
    });

    // Initial load
    const initialTheme = store.getState().settings?.theme;
    if (initialTheme) {
      setThemeMode(initialTheme);
    }

    return unsubscribe;
  }, []);

  const handleSetThemeMode = useCallback((mode: ThemeMode) => {
    setThemeMode(mode);
  }, []);

  return (
    <ThemeProvider themeMode={themeMode} setThemeMode={handleSetThemeMode}>
      <SafeAreaProvider>
        <RootNavigator />
        <StatusBar style="auto" />
      </SafeAreaProvider>
    </ThemeProvider>
  );
}

function LoadingScreen() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <ActivityIndicator size="large" color="#FF6B35" />
    </View>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={<LoadingScreen />} persistor={persistor}>
        <AppContent />
      </PersistGate>
    </Provider>
  );
}
