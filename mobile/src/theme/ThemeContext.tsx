import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { colors, ColorScheme } from './colors';
import { typography } from './typography';
import { spacing, borderRadius } from './spacing';
import { ThemeMode } from '@/types/settings';

interface Theme {
  colors: ColorScheme;
  typography: typeof typography;
  spacing: typeof spacing;
  borderRadius: typeof borderRadius;
  isDark: boolean;
}

interface ThemeContextValue {
  theme: Theme;
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

interface ThemeProviderProps {
  children: React.ReactNode;
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
}

export function ThemeProvider({ children, themeMode, setThemeMode }: ThemeProviderProps) {
  const systemColorScheme = useColorScheme();

  const theme = useMemo<Theme>(() => {
    let isDark: boolean;

    if (themeMode === 'system') {
      isDark = systemColorScheme === 'dark';
    } else {
      isDark = themeMode === 'dark';
    }

    return {
      colors: isDark ? colors.dark : colors.light,
      typography,
      spacing,
      borderRadius,
      isDark,
    };
  }, [themeMode, systemColorScheme]);

  const value = useMemo(
    () => ({
      theme,
      themeMode,
      setThemeMode,
    }),
    [theme, themeMode, setThemeMode]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
