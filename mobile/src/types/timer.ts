export interface TimerState {
  activeRecipeId: string | null;
  currentStageIndex: number;
  remainingSeconds: number;
  isPaused: boolean;
  isRunning: boolean;
  isComplete: boolean;
  startedAt: string | null;
}
