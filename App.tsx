import React, { useEffect } from 'react';
import { StatusBar, View, ActivityIndicator, StyleSheet } from 'react-native';

import AppNavigator from './src/navigation/AppNavigator';
import { ThemeProvider, useTheme } from './src/context/ThemeContext';
import { setupNotificationChannel } from './src/services/notifications';

/**
 * 🔐 Initialize global services safely
 */
function AppInitializer({ children }: { children: React.ReactNode }) {
  const { colors, theme } = useTheme();

  useEffect(() => {
    const init = async () => {
      try {
        await setupNotificationChannel();
      } catch (error) {
        console.log('Notification setup error:', error);
      }
    };

    init();
  }, []);

  return (
    <>
      {/* ✅ Status bar matches theme */}
      <StatusBar
        barStyle={theme === 'dark' ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />

      {children}
    </>
  );
}

/**
 * 🚀 Root App
 */
export default function App() {
  return (
    <ThemeProvider>
      <AppInitializer> 
        <AppNavigator />
      </AppInitializer>
    </ThemeProvider>
  );
}