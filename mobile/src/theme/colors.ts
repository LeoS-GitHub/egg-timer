export const colors = {
  light: {
    background: '#FFFFFF',
    surface: '#F5F5F5',
    surfaceVariant: '#EEEEEE',
    primary: '#FF6B35', // Warm orange (egg yolk inspired)
    primaryLight: '#FF8F66',
    primaryDark: '#E55A2B',
    secondary: '#4ECDC4', // Teal accent
    secondaryLight: '#7ED9D3',
    secondaryDark: '#3DBDB5',
    text: '#1A1A1A',
    textSecondary: '#666666',
    textTertiary: '#999999',
    border: '#E0E0E0',
    divider: '#F0F0F0',
    success: '#4CAF50',
    warning: '#FFC107',
    error: '#F44336',
    white: '#FFFFFF',
    black: '#000000',
  },
  dark: {
    background: '#121212',
    surface: '#1E1E1E',
    surfaceVariant: '#2D2D2D',
    primary: '#FF6B35',
    primaryLight: '#FF8F66',
    primaryDark: '#E55A2B',
    secondary: '#4ECDC4',
    secondaryLight: '#7ED9D3',
    secondaryDark: '#3DBDB5',
    text: '#FFFFFF',
    textSecondary: '#AAAAAA',
    textTertiary: '#777777',
    border: '#404040',
    divider: '#333333',
    success: '#66BB6A',
    warning: '#FFCA28',
    error: '#EF5350',
    white: '#FFFFFF',
    black: '#000000',
  },
};

// Type for the color scheme (allows both light and dark to be assignable)
export interface ColorScheme {
  background: string;
  surface: string;
  surfaceVariant: string;
  primary: string;
  primaryLight: string;
  primaryDark: string;
  secondary: string;
  secondaryLight: string;
  secondaryDark: string;
  text: string;
  textSecondary: string;
  textTertiary: string;
  border: string;
  divider: string;
  success: string;
  warning: string;
  error: string;
  white: string;
  black: string;
}

export type ThemeColors = keyof ColorScheme;
