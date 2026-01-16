export type RootStackParamList = {
  Home: undefined;
  RecipeList: undefined;
  RecipeDetail: { recipeId: string };
  ActiveTimer: { recipeId: string };
  Settings: undefined;
};

// Extend the navigation types for useNavigation hook
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
