import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Recipe } from '@/types/recipe';
import { BUILT_IN_RECIPES } from '@/constants/recipes';

interface RecipesState {
  builtIn: Recipe[];
  custom: Recipe[];
}

const initialState: RecipesState = {
  builtIn: BUILT_IN_RECIPES,
  custom: [],
};

const recipesSlice = createSlice({
  name: 'recipes',
  initialState,
  reducers: {
    addCustomRecipe: (state, action: PayloadAction<Recipe>) => {
      state.custom.push(action.payload);
    },
    updateCustomRecipe: (state, action: PayloadAction<Recipe>) => {
      const index = state.custom.findIndex(r => r.id === action.payload.id);
      if (index !== -1) {
        state.custom[index] = action.payload;
      }
    },
    deleteCustomRecipe: (state, action: PayloadAction<string>) => {
      state.custom = state.custom.filter(r => r.id !== action.payload);
    },
    setCustomRecipes: (state, action: PayloadAction<Recipe[]>) => {
      state.custom = action.payload;
    },
  },
});

export const { addCustomRecipe, updateCustomRecipe, deleteCustomRecipe, setCustomRecipes } =
  recipesSlice.actions;

export default recipesSlice.reducer;
