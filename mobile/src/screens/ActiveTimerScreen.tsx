import React, { useEffect, useCallback } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '@/theme';
import { Text } from '@/components/Text';
import { RootStackParamList } from '@/types/navigation';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import {
  startTimer,
  pauseTimer,
  resumeTimer,
  tick,
  nextStage,
  completeTimer,
  resetTimer,
} from '@/store/timerSlice';

type ActiveTimerRouteProp = RouteProp<RootStackParamList, 'ActiveTimer'>;
type ActiveTimerNavigationProp = NativeStackNavigationProp<RootStackParamList, 'ActiveTimer'>;

export function ActiveTimerScreen() {
  const navigation = useNavigation<ActiveTimerNavigationProp>();
  const route = useRoute<ActiveTimerRouteProp>();
  const { theme } = useTheme();
  const dispatch = useAppDispatch();
  const { recipeId } = route.params;

  const timerState = useAppSelector(state => state.timer);
  const settings = useAppSelector(state => state.settings);
  const builtInRecipes = useAppSelector(state => state.recipes.builtIn);
  const customRecipes = useAppSelector(state => state.recipes.custom);
  const recipe = [...builtInRecipes, ...customRecipes].find(r => r.id === recipeId);

  const currentStage = recipe?.stages[timerState.currentStageIndex];
  const isLastStage = recipe ? timerState.currentStageIndex >= recipe.stages.length - 1 : false;

  // Initialize timer when screen loads
  useEffect(() => {
    if (recipe && !timerState.isRunning && !timerState.isComplete) {
      const firstStage = recipe.stages[0];
      dispatch(
        startTimer({
          recipeId: recipe.id,
          totalSeconds: firstStage.durationSeconds,
        })
      );
    }
  }, [recipe, dispatch, timerState.isRunning, timerState.isComplete]);

  // Timer tick
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (timerState.isRunning && timerState.remainingSeconds > 0) {
      interval = setInterval(() => {
        dispatch(tick());
      }, 1000);
    } else if (timerState.isRunning && timerState.remainingSeconds === 0) {
      // Stage complete
      if (settings.timerProgression === 'automatic' && !isLastStage) {
        handleNextStage();
      }
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerState.isRunning, timerState.remainingSeconds, settings.timerProgression, isLastStage]);

  const handleNextStage = useCallback(() => {
    if (!recipe) return;

    if (isLastStage) {
      dispatch(completeTimer());
    } else {
      const nextStageData = recipe.stages[timerState.currentStageIndex + 1];
      dispatch(nextStage(nextStageData.durationSeconds));
    }
  }, [recipe, timerState.currentStageIndex, isLastStage, dispatch]);

  const handlePauseResume = () => {
    if (timerState.isPaused) {
      dispatch(resumeTimer());
    } else {
      dispatch(pauseTimer());
    }
  };

  const handleReset = () => {
    dispatch(resetTimer());
    navigation.goBack();
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (!recipe) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Text variant="bodyLarge">Recipe not found</Text>
      </View>
    );
  }

  if (timerState.isComplete) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Text variant="displaySmall" style={styles.completeTitle}>
          Done!
        </Text>
        <Text variant="bodyLarge" color="textSecondary" style={styles.completeSubtitle}>
          Your {recipe.name} is ready
        </Text>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: theme.colors.primary }]}
          onPress={handleReset}
        >
          <Text variant="titleMedium" style={{ color: theme.colors.white }}>
            Back to Recipes
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.stageInfo}>
        <Text variant="labelLarge" color="primary">
          Stage {timerState.currentStageIndex + 1} of {recipe.stages.length}
        </Text>
        <Text variant="headlineMedium" style={styles.stageName}>
          {currentStage?.name}
        </Text>
        <Text variant="bodyMedium" color="textSecondary">
          {currentStage?.description}
        </Text>
      </View>

      <View style={styles.timerContainer}>
        <Text variant="displayLarge" style={styles.timerText}>
          {formatTime(timerState.remainingSeconds)}
        </Text>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity
          style={[styles.controlButton, { backgroundColor: theme.colors.surface }]}
          onPress={handleReset}
        >
          <Text variant="titleMedium">Reset</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.mainButton, { backgroundColor: theme.colors.primary }]}
          onPress={handlePauseResume}
        >
          <Text variant="titleLarge" style={{ color: theme.colors.white }}>
            {timerState.isPaused ? 'Resume' : 'Pause'}
          </Text>
        </TouchableOpacity>

        {(settings.timerProgression === 'manual' ||
          (settings.timerProgression === 'hybrid' && timerState.remainingSeconds === 0)) && (
          <TouchableOpacity
            style={[styles.controlButton, { backgroundColor: theme.colors.secondary }]}
            onPress={handleNextStage}
          >
            <Text variant="titleMedium" style={{ color: theme.colors.white }}>
              {isLastStage ? 'Done' : 'Next'}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  stageInfo: {
    alignItems: 'center',
    marginTop: 32,
  },
  stageName: {
    marginTop: 8,
    marginBottom: 4,
    textAlign: 'center',
  },
  timerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timerText: {
    fontVariant: ['tabular-nums'],
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    marginBottom: 32,
  },
  controlButton: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  mainButton: {
    paddingVertical: 20,
    paddingHorizontal: 48,
    borderRadius: 16,
  },
  completeTitle: {
    textAlign: 'center',
    marginTop: 100,
  },
  completeSubtitle: {
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 48,
  },
  button: {
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 12,
    alignSelf: 'center',
  },
});
