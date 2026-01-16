import React from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '@/theme';
import { Text } from '@/components/Text';
import { RootStackParamList } from '@/types/navigation';
import { useAppSelector } from '@/store/hooks';
import { Recipe } from '@/types/recipe';

type RecipeListNavigationProp = NativeStackNavigationProp<RootStackParamList, 'RecipeList'>;

export function RecipeListScreen() {
  const navigation = useNavigation<RecipeListNavigationProp>();
  const { theme } = useTheme();
  const builtInRecipes = useAppSelector(state => state.recipes.builtIn);
  const customRecipes = useAppSelector(state => state.recipes.custom);

  const allRecipes = [...builtInRecipes, ...customRecipes];

  const renderRecipeCard = ({ item }: { item: Recipe }) => (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: theme.colors.surface }]}
      onPress={() => navigation.navigate('RecipeDetail', { recipeId: item.id })}
    >
      <Text variant="titleMedium">{item.name}</Text>
      <Text variant="bodyMedium" color="textSecondary" numberOfLines={2}>
        {item.description}
      </Text>
      <View style={styles.cardFooter}>
        <Text variant="labelSmall" color="textTertiary">
          {item.stages.length} stages
        </Text>
        <Text variant="labelSmall" color="primary">
          {item.doneness}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <FlatList
        data={allRecipes}
        renderItem={renderRecipeCard}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    padding: 16,
  },
  card: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
});
