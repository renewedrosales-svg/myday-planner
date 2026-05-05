import React, { useEffect, useState } from 'react';
import {
  View,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import {
  NavigationContainer,
  DefaultTheme,
  DarkTheme,
} from '@react-navigation/native';

import { supabase } from '../services/supabase';

import AuthNavigator from './AuthNavigator';
import TabNavigator from './TabNavigator';
import { useTheme } from '../context/ThemeContext';

export default function AppNavigator() {
  const { theme, colors } = useTheme();

  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    /**
     * 🔐 Get current session
     */
    const getSession = async () => {
      try {
        const { data, error } = await supabase.auth.getSession();

        if (error) throw error;

        if (isMounted) {
          setSession(data.session);
        }
      } catch (err) {
        console.log('Session error:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    getSession();

    /**
     * 🔄 Listen for auth changes
     */
    const { data: authListener } =
      supabase.auth.onAuthStateChange((_event, session) => {
        setSession(session);
      });

    return () => {
      isMounted = false;

      // ✅ Safe unsubscribe (new + old SDK compatible)
      authListener?.subscription?.unsubscribe?.();
    };
  }, []);

  /**
   * ⏳ Loading Screen (Premium feel)
   */
  if (loading) {
    return (
      <View
        style={[
          styles.loader,
          { backgroundColor: colors.background },
        ]}
      >
        <ActivityIndicator
          size="large"
          color={colors.primary}
        />
      </View>
    );
  }

  /**
   * 🎨 Navigation Theme Sync
   */
  const navigationTheme =
    theme === 'dark'
      ? {
          ...DarkTheme,
          colors: {
            ...DarkTheme.colors,
            background: colors.background,
            card: colors.card,
            text: colors.text,
            border: 'transparent',
          },
        }
      : {
          ...DefaultTheme,
          colors: {
            ...DefaultTheme.colors,
            background: colors.background,
            card: colors.card,
            text: colors.text,
            border: 'transparent',
          },
        };

  return (
    <NavigationContainer theme={navigationTheme}>
      {session ? <TabNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});