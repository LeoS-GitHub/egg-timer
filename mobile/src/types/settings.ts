import { EggSize, StartingTemp } from './recipe';

export type TimerProgression = 'manual' | 'automatic' | 'hybrid';
export type ThemeMode = 'light' | 'dark' | 'system';

export interface UserSettings {
  timerProgression: TimerProgression;
  defaultEggSize: EggSize;
  defaultStartingTemp: StartingTemp;
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  selectedAlarmSound: string;
  theme: ThemeMode;
  altitudeMeters: number;
}
