import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TimerState } from '@/types/timer';

const initialState: TimerState = {
  activeRecipeId: null,
  currentStageIndex: 0,
  remainingSeconds: 0,
  isPaused: false,
  isRunning: false,
  isComplete: false,
  startedAt: null,
};

interface StartTimerPayload {
  recipeId: string;
  totalSeconds: number;
}

const timerSlice = createSlice({
  name: 'timer',
  initialState,
  reducers: {
    startTimer: (state, action: PayloadAction<StartTimerPayload>) => {
      state.activeRecipeId = action.payload.recipeId;
      state.remainingSeconds = action.payload.totalSeconds;
      state.currentStageIndex = 0;
      state.isPaused = false;
      state.isRunning = true;
      state.isComplete = false;
      state.startedAt = new Date().toISOString();
    },
    pauseTimer: state => {
      state.isPaused = true;
      state.isRunning = false;
    },
    resumeTimer: state => {
      state.isPaused = false;
      state.isRunning = true;
    },
    tick: state => {
      if (state.isRunning && state.remainingSeconds > 0) {
        state.remainingSeconds -= 1;
      }
    },
    setRemainingTime: (state, action: PayloadAction<number>) => {
      state.remainingSeconds = action.payload;
    },
    nextStage: (state, action: PayloadAction<number>) => {
      state.currentStageIndex += 1;
      state.remainingSeconds = action.payload;
    },
    completeTimer: state => {
      state.isRunning = false;
      state.isComplete = true;
    },
    resetTimer: () => initialState,
  },
});

export const {
  startTimer,
  pauseTimer,
  resumeTimer,
  tick,
  setRemainingTime,
  nextStage,
  completeTimer,
  resetTimer,
} = timerSlice.actions;

export default timerSlice.reducer;
