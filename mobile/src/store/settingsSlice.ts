import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { UserSettings } from '@/types/settings';

const initialState: UserSettings = {
  timerProgression: 'automatic',
  defaultEggSize: 'large',
  defaultStartingTemp: 'fridge',
  soundEnabled: true,
  vibrationEnabled: true,
  selectedAlarmSound: 'default',
  theme: 'system',
  altitudeMeters: 0,
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    updateSettings: (state, action: PayloadAction<Partial<UserSettings>>) => {
      return { ...state, ...action.payload };
    },
    resetSettings: () => initialState,
  },
});

export const { updateSettings, resetSettings } = settingsSlice.actions;

export default settingsSlice.reducer;
