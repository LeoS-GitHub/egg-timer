import React from 'react';
import { Text as RNText, TextProps as RNTextProps, StyleSheet } from 'react-native';
import { useTheme } from '@/theme';
import { typography, TypographyVariant } from '@/theme/typography';
import { ThemeColors } from '@/theme/colors';

interface TextProps extends RNTextProps {
  variant?: TypographyVariant;
  color?: ThemeColors;
  children: React.ReactNode;
}

export function Text({
  variant = 'bodyMedium',
  color = 'text',
  style,
  children,
  ...props
}: TextProps) {
  const { theme } = useTheme();

  return (
    <RNText
      style={[typography[variant], { color: theme.colors[color] }, style]}
      {...props}
    >
      {children}
    </RNText>
  );
}
