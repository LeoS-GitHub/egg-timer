import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '@/theme';
import { Text } from '@/components/Text';
import { RootStackParamList } from '@/types/navigation';
import { useAppSelector } from '@/store/hooks';

type RecipeDetailRouteProp = RouteProp<RootStackParamList, 'RecipeDetail'>;
type RecipeDetailNavigationProp = NativeStackNavigationProp<RootStackParamList, 'RecipeDetail'>;

export function RecipeDetailScreen() {
  const navigation = useNavigation<RecipeDetailNavigationProp>();
  const route = useRoute<RecipeDetailRouteProp>();
  const { theme } = useTheme();
  const { recipeId } = route.params;

  const builtInRecipes = useAppSelector(state => state.recipes.builtIn);
  const customRecipes = useAppSelector(state => state.recipes.custom);
  const recipe = [...builtInRecipes, ...customRecipes].find(r => r.id === recipeId);

  if (!recipe) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Text variant="bodyLarge">Recipe not found</Text>
      </View>
    );
  }

  const formatTime = (seconds: number): string => {
    if (seconds === 0) return 'Until ready';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    if (mins === 0) return `${secs}s`;
    if (secs === 0) return `${mins}m`;
    return `${mins}m ${secs}s`;
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text variant="headlineMedium" style={styles.title}>
          {recipe.name}
        </Text>
        <Text variant="bodyLarge" color="textSecondary" style={styles.description}>
          {recipe.description}
        </Text>

        <View style={styles.infoRow}>
          <View style={[styles.infoBadge, { backgroundColor: theme.colors.surfaceVariant }]}>
            <Text variant="labelSmall" color="textSecondary">
              Size
            </Text>
            <Text variant="titleSmall">{recipe.eggSize}</Text>
          </View>
          <View style={[styles.infoBadge, { backgroundColor: theme.colors.surfaceVariant }]}>
            <Text variant="labelSmall" color="textSecondary">
              Temp
            </Text>
            <Text variant="titleSmall">{recipe.startingTemp}</Text>
          </View>
          <View style={[styles.infoBadge, { backgroundColor: theme.colors.surfaceVariant }]}>
            <Text variant="labelSmall" color="textSecondary">
              Doneness
            </Text>
            <Text variant="titleSmall">{recipe.doneness}</Text>
          </View>
        </View>

        <Text variant="titleLarge" style={styles.sectionTitle}>
          Stages
        </Text>

        {recipe.stages.map((stage, index) => (
          <View
            key={stage.id}
            style={[styles.stageCard, { backgroundColor: theme.colors.surface }]}
          >
            <View style={styles.stageHeader}>
              <View
                style={[styles.stageNumber, { backgroundColor: theme.colors.primary }]}
              >
                <Text variant="labelMedium" style={{ color: theme.colors.white }}>
                  {index + 1}
                </Text>
              </View>
              <Text variant="titleMedium" style={styles.stageName}>
                {stage.name}
              </Text>
              <Text variant="labelMedium" color="primary">
                {formatTime(stage.durationSeconds)}
              </Text>
            </View>
            <Text variant="bodyMedium" color="textSecondary">
              {stage.description}
            </Text>
          </View>
        ))}
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: theme.colors.background }]}>
        <TouchableOpacity
          style={[styles.startButton, { backgroundColor: theme.colors.primary }]}
          onPress={() => navigation.navigate('ActiveTimer', { recipeId: recipe.id })}
        >
          <Text variant="titleMedium" style={{ color: theme.colors.white }}>
            Start Timer
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 100,
  },
  title: {
    marginBottom: 8,
  },
  description: {
    marginBottom: 24,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  infoBadge: {
    flex: 1,
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    marginHorizontal: 4,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  stageCard: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  stageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  stageNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stageName: {
    flex: 1,
    marginLeft: 12,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    paddingBottom: 32,
  },
  startButton: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
});
