import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Theme = 'dark' | 'light';

type ThemeContextType = {
  theme: Theme;
  toggleTheme: () => void;
  colors: typeof darkColors;
};

const darkColors = {
  background: '#0B0B0B',
  card: '#1A1A1A',
  text: '#FFFFFF',
  subtext: '#AAAAAA',
  primary: '#4F46E5',
  danger: '#DC2626',
  success: '#16A34A',
  warning: '#F59E0B',
};

const lightColors = {
  background: '#FFFFFF',
  card: '#F3F4F6',
  text: '#111827',
  subtext: '#6B7280',
  primary: '#4F46E5',
  danger: '#DC2626',
  success: '#16A34A',
  warning: '#F59E0B',
};

const ThemeContext = createContext<ThemeContextType | null>(null);

export const ThemeProvider = ({ children }: any) => {
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    loadTheme();
  }, []);

  const loadTheme = async () => {
    const saved = await AsyncStorage.getItem('theme');
    if (saved) setTheme(saved as Theme);
  };

  const toggleTheme = async () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    await AsyncStorage.setItem('theme', newTheme);
  };

  const colors = theme === 'dark' ? darkColors : lightColors;

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside ThemeProvider');
  return context;
};