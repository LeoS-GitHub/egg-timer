import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { useTheme } from '@/theme';
import { Text } from '@/components/Text';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { updateSettings } from '@/store/settingsSlice';
import { TimerProgression, ThemeMode } from '@/types/settings';
import { EggSize, StartingTemp } from '@/types/recipe';

export function SettingsScreen() {
  const { theme, themeMode, setThemeMode } = useTheme();
  const dispatch = useAppDispatch();
  const settings = useAppSelector(state => state.settings);

  const renderOptionGroup = <T extends string>(
    label: string,
    options: T[],
    selected: T,
    onSelect: (value: T) => void
  ) => (
    <View style={styles.settingGroup}>
      <Text variant="titleSmall" color="textSecondary" style={styles.settingLabel}>
        {label}
      </Text>
      <View style={styles.optionRow}>
        {options.map(option => (
          <TouchableOpacity
            key={option}
            style={[
              styles.optionButton,
              {
                backgroundColor:
                  selected === option ? theme.colors.primary : theme.colors.surface,
              },
            ]}
            onPress={() => onSelect(option)}
          >
            <Text
              variant="labelMedium"
              style={{
                color: selected === option ? theme.colors.white : theme.colors.text,
                textTransform: 'capitalize',
              }}
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderToggle = (
    label: string,
    description: string,
    value: boolean,
    onToggle: (value: boolean) => void
  ) => (
    <View style={[styles.toggleRow, { backgroundColor: theme.colors.surface }]}>
      <View style={styles.toggleText}>
        <Text variant="titleMedium">{label}</Text>
        <Text variant="bodySmall" color="textSecondary">
          {description}
        </Text>
      </View>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: theme.colors.border, true: theme.colors.primaryLight }}
        thumbColor={value ? theme.colors.primary : theme.colors.surface}
      />
    </View>
  );

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      <Text variant="titleLarge" style={styles.sectionTitle}>
        Timer Behavior
      </Text>

      {renderOptionGroup<TimerProgression>(
        'Stage Progression',
        ['manual', 'automatic', 'hybrid'],
        settings.timerProgression,
        value => dispatch(updateSettings({ timerProgression: value }))
      )}

      <Text variant="bodySmall" color="textTertiary" style={styles.hint}>
        Manual: Tap to advance stages. Automatic: Stages advance automatically. Hybrid: Auto-advance
        with option to pause.
      </Text>

      <Text variant="titleLarge" style={styles.sectionTitle}>
        Default Egg Settings
      </Text>

      {renderOptionGroup<EggSize>(
        'Egg Size',
        ['small', 'medium', 'large', 'jumbo'],
        settings.defaultEggSize,
        value => dispatch(updateSettings({ defaultEggSize: value }))
      )}

      {renderOptionGroup<StartingTemp>(
        'Starting Temperature',
        ['fridge', 'room'],
        settings.defaultStartingTemp,
        value => dispatch(updateSettings({ defaultStartingTemp: value }))
      )}

      <Text variant="titleLarge" style={styles.sectionTitle}>
        Alerts
      </Text>

      {renderToggle('Sound', 'Play sound when timer completes', settings.soundEnabled, value =>
        dispatch(updateSettings({ soundEnabled: value }))
      )}

      {renderToggle(
        'Vibration',
        'Vibrate when timer completes',
        settings.vibrationEnabled,
        value => dispatch(updateSettings({ vibrationEnabled: value }))
      )}

      <Text variant="titleLarge" style={styles.sectionTitle}>
        Appearance
      </Text>

      {renderOptionGroup<ThemeMode>(
        'Theme',
        ['light', 'dark', 'system'],
        themeMode,
        value => {
          setThemeMode(value);
          dispatch(updateSettings({ theme: value }));
        }
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 48,
  },
  sectionTitle: {
    marginTop: 24,
    marginBottom: 16,
  },
  settingGroup: {
    marginBottom: 16,
  },
  settingLabel: {
    marginBottom: 8,
  },
  optionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  optionButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  hint: {
    marginTop: -8,
    marginBottom: 16,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  toggleText: {
    flex: 1,
    marginRight: 16,
  },
});
