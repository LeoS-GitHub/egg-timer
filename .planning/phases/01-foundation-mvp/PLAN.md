# Phase 1: Foundation MVP

## Objective
Build a fully functional egg timer app with multi-stage recipes that works entirely offline. This phase alone creates a portfolio-worthy project.

## Deliverables
- Working React Native app with Expo
- Multi-stage timer engine
- Pre-built egg recipes
- Local storage persistence
- Sound/vibration alerts
- Clean, themed UI

---

## Task Breakdown

### 1.1 Project Setup
**Goal:** Initialize React Native project with proper tooling

#### Tasks:
- [ ] **1.1.1** Initialize Expo project with TypeScript template
  ```bash
  npx create-expo-app@latest mobile --template expo-template-blank-typescript
  ```
- [ ] **1.1.2** Configure ESLint + Prettier
  - Install: `eslint`, `prettier`, `@typescript-eslint/*`
  - Create `.eslintrc.js` and `.prettierrc`
- [ ] **1.1.3** Set up path aliases in `tsconfig.json`
  ```json
  {
    "compilerOptions": {
      "baseUrl": ".",
      "paths": {
        "@/*": ["src/*"]
      }
    }
  }
  ```
- [ ] **1.1.4** Create directory structure
  ```
  src/
  ├── components/
  ├── screens/
  ├── navigation/
  ├── store/
  ├── hooks/
  ├── services/
  ├── utils/
  ├── types/
  ├── constants/
  └── theme/
  ```
- [ ] **1.1.5** Install core dependencies
  ```bash
  npx expo install @react-navigation/native @react-navigation/native-stack
  npx expo install react-native-screens react-native-safe-area-context
  npx expo install @reduxjs/toolkit react-redux redux-persist
  npx expo install @react-native-async-storage/async-storage
  npx expo install expo-av expo-haptics expo-notifications
  ```

#### Verification:
- App runs with `npx expo start`
- TypeScript compiles without errors
- ESLint passes

---

### 1.2 Theme & Design System
**Goal:** Establish consistent visual language

#### Tasks:
- [ ] **1.2.1** Create theme constants
  ```typescript
  // src/theme/colors.ts
  export const colors = {
    light: {
      background: '#FFFFFF',
      surface: '#F5F5F5',
      primary: '#FF6B35',      // Warm orange (egg yolk inspired)
      secondary: '#4ECDC4',    // Teal accent
      text: '#1A1A1A',
      textSecondary: '#666666',
      border: '#E0E0E0',
      success: '#4CAF50',
      warning: '#FFC107',
      error: '#F44336',
    },
    dark: {
      background: '#1A1A1A',
      surface: '#2D2D2D',
      primary: '#FF6B35',
      secondary: '#4ECDC4',
      text: '#FFFFFF',
      textSecondary: '#AAAAAA',
      border: '#404040',
      success: '#4CAF50',
      warning: '#FFC107',
      error: '#F44336',
    }
  };
  ```
- [ ] **1.2.2** Create typography scale
- [ ] **1.2.3** Create spacing constants
- [ ] **1.2.4** Build ThemeProvider with context
- [ ] **1.2.5** Create `useTheme` hook
- [ ] **1.2.6** Implement system theme detection

#### Verification:
- Theme switches between light/dark
- Colors consistent across app

---

### 1.3 Navigation Setup
**Goal:** Set up app navigation structure

#### Tasks:
- [ ] **1.3.1** Create navigation types
  ```typescript
  // src/types/navigation.ts
  export type RootStackParamList = {
    Home: undefined;
    RecipeList: undefined;
    RecipeDetail: { recipeId: string };
    ActiveTimer: { recipeId: string };
    Settings: undefined;
  };
  ```
- [ ] **1.3.2** Create RootNavigator
- [ ] **1.3.3** Create placeholder screens
  - HomeScreen
  - RecipeListScreen
  - RecipeDetailScreen
  - ActiveTimerScreen
  - SettingsScreen
- [ ] **1.3.4** Configure navigation theming

#### Verification:
- Can navigate between all screens
- Back navigation works

---

### 1.4 Redux Store Setup
**Goal:** Configure state management with persistence

#### Tasks:
- [ ] **1.4.1** Create store configuration
  ```typescript
  // src/store/index.ts
  ```
- [ ] **1.4.2** Create `timerSlice`
  - State: activeRecipe, currentStage, remainingTime, isPaused
  - Actions: startTimer, pauseTimer, resumeTimer, resetTimer, tick, nextStage
- [ ] **1.4.3** Create `settingsSlice`
  - State: progression mode, egg defaults, sound, vibration, theme
  - Actions: updateSettings
- [ ] **1.4.4** Create `recipesSlice`
  - State: built-in recipes, custom recipes
  - Actions: addCustomRecipe, updateRecipe, deleteRecipe
- [ ] **1.4.5** Configure Redux Persist with AsyncStorage
- [ ] **1.4.6** Create typed hooks (`useAppSelector`, `useAppDispatch`)

#### Verification:
- State persists across app restarts
- Redux DevTools shows state changes

---

### 1.5 Core Types & Constants
**Goal:** Define all TypeScript types and built-in data

#### Tasks:
- [ ] **1.5.1** Create core types
  ```typescript
  // src/types/recipe.ts
  // src/types/timer.ts
  // src/types/settings.ts
  ```
- [ ] **1.5.2** Create built-in recipes data
  ```typescript
  // src/constants/recipes.ts
  export const BUILT_IN_RECIPES: Recipe[] = [
    {
      id: 'soft-boiled',
      name: 'Soft Boiled Egg',
      description: 'Runny yolk, set whites',
      stages: [
        { name: 'Boil Water', duration: 0, isDynamic: true },
        { name: 'Lower Eggs Gently', duration: 30 },
        { name: 'Simmer', duration: 360 }, // 6 minutes
        { name: 'Ice Bath', duration: 120 },
      ],
      doneness: 'soft',
      // ...
    },
    // medium-boiled, hard-boiled, poached, etc.
  ];
  ```
- [ ] **1.5.3** Create timing calculation utilities
  ```typescript
  // src/utils/eggCalculations.ts
  function calculateCookTime(
    doneness: Doneness,
    eggSize: EggSize,
    startingTemp: StartingTemp,
    altitudeMeters: number
  ): number
  ```

#### Verification:
- Types compile without errors
- Recipe data is valid

---

### 1.6 Timer Engine
**Goal:** Build the core timer logic

#### Tasks:
- [ ] **1.6.1** Create `useTimer` hook
  ```typescript
  // src/hooks/useTimer.ts
  function useTimer() {
    // Manages setInterval
    // Dispatches tick actions
    // Handles stage transitions
    // Returns: start, pause, resume, reset, skip
  }
  ```
- [ ] **1.6.2** Implement background timer handling
  - Store timer start time
  - Calculate elapsed on foreground
- [ ] **1.6.3** Create stage transition logic
  - Manual: wait for user tap
  - Automatic: proceed immediately
  - Hybrid: auto with cancel option
- [ ] **1.6.4** Add sound alerts (expo-av)
  ```typescript
  // src/services/audio.ts
  ```
- [ ] **1.6.5** Add haptic feedback (expo-haptics)
  ```typescript
  // src/services/haptics.ts
  ```

#### Verification:
- Timer counts down accurately
- Stage transitions work in all modes
- Sound/vibration triggers on completion

---

### 1.7 UI Components
**Goal:** Build reusable UI components

#### Tasks:
- [ ] **1.7.1** Create base components
  - `Button` (primary, secondary, outline variants)
  - `Card`
  - `Text` (with typography variants)
  - `IconButton`
- [ ] **1.7.2** Create timer components
  - `TimerDisplay` (circular progress with time)
  - `StageIndicator` (shows current/total stages)
  - `StageList` (shows all stages with progress)
- [ ] **1.7.3** Create recipe components
  - `RecipeCard` (for list view)
  - `RecipeHeader` (for detail view)
- [ ] **1.7.4** Create settings components
  - `SettingRow`
  - `SettingToggle`
  - `SettingPicker`

#### Verification:
- Components render correctly
- Components respond to theme

---

### 1.8 Screens Implementation
**Goal:** Build all app screens

#### Tasks:
- [ ] **1.8.1** HomeScreen
  - Quick-start buttons for common recipes
  - "Start Cooking" CTA
  - Recent/favorite recipes
- [ ] **1.8.2** RecipeListScreen
  - List of all recipes (built-in + custom)
  - Search/filter capability
  - Recipe cards with preview
- [ ] **1.8.3** RecipeDetailScreen
  - Recipe info and image
  - Stage breakdown
  - Egg parameter adjustments (size, temp)
  - "Start Timer" button
- [ ] **1.8.4** ActiveTimerScreen
  - Large timer display
  - Current stage info
  - Next stage preview
  - Pause/Resume/Reset controls
  - Stage skip option
  - Completion celebration
- [ ] **1.8.5** SettingsScreen
  - Timer progression mode
  - Default egg parameters
  - Sound/vibration toggles
  - Theme selection
  - Altitude setting

#### Verification:
- All screens functional
- Navigation flow intuitive
- UI responsive to different screen sizes

---

### 1.9 Local Storage Integration
**Goal:** Persist user data locally

#### Tasks:
- [ ] **1.9.1** Configure AsyncStorage with Redux Persist (done in 1.4)
- [ ] **1.9.2** Create storage service for non-Redux data
  ```typescript
  // src/services/storage.ts
  ```
- [ ] **1.9.3** Implement settings persistence
- [ ] **1.9.4** Implement custom recipes persistence
- [ ] **1.9.5** Add migration strategy for future schema changes

#### Verification:
- Settings persist across app restarts
- Custom recipes persist
- No data loss on app update

---

### 1.10 Polish & Testing
**Goal:** Ensure quality and reliability

#### Tasks:
- [ ] **1.10.1** Add loading states
- [ ] **1.10.2** Add error boundaries
- [ ] **1.10.3** Test on iOS simulator
- [ ] **1.10.4** Test on Android emulator
- [ ] **1.10.5** Fix any platform-specific issues
- [ ] **1.10.6** Optimize performance (memo, callbacks)
- [ ] **1.10.7** Write README with setup instructions

#### Verification:
- No crashes or freezes
- Smooth 60fps animations
- Works on both platforms

---

## File Checklist

### Source Files
```
src/
├── components/
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Text.tsx
│   ├── IconButton.tsx
│   ├── TimerDisplay.tsx
│   ├── StageIndicator.tsx
│   ├── StageList.tsx
│   ├── RecipeCard.tsx
│   ├── RecipeHeader.tsx
│   ├── SettingRow.tsx
│   ├── SettingToggle.tsx
│   └── SettingPicker.tsx
├── screens/
│   ├── HomeScreen.tsx
│   ├── RecipeListScreen.tsx
│   ├── RecipeDetailScreen.tsx
│   ├── ActiveTimerScreen.tsx
│   └── SettingsScreen.tsx
├── navigation/
│   └── RootNavigator.tsx
├── store/
│   ├── index.ts
│   ├── timerSlice.ts
│   ├── settingsSlice.ts
│   └── recipesSlice.ts
├── hooks/
│   ├── useTimer.ts
│   ├── useTheme.ts
│   ├── useAppSelector.ts
│   └── useAppDispatch.ts
├── services/
│   ├── audio.ts
│   ├── haptics.ts
│   └── storage.ts
├── utils/
│   └── eggCalculations.ts
├── types/
│   ├── recipe.ts
│   ├── timer.ts
│   ├── settings.ts
│   └── navigation.ts
├── constants/
│   └── recipes.ts
└── theme/
    ├── colors.ts
    ├── typography.ts
    ├── spacing.ts
    ├── ThemeProvider.tsx
    └── index.ts
```

---

## Completion Criteria

### Functional
- [ ] User can browse pre-built recipes
- [ ] User can start a multi-stage timer
- [ ] Timer counts down accurately
- [ ] Stage transitions work (all 3 modes)
- [ ] Sound plays when stage completes
- [ ] Vibration triggers when stage completes
- [ ] User can pause/resume/reset timer
- [ ] Settings persist across app restarts
- [ ] App works completely offline
- [ ] Light/dark theme works

### Technical
- [ ] No TypeScript errors
- [ ] No ESLint warnings
- [ ] App runs on iOS simulator
- [ ] App runs on Android emulator
- [ ] No console errors/warnings
- [ ] Smooth animations (60fps)

### Documentation
- [ ] README with setup instructions
- [ ] Code comments where non-obvious

---

## Estimated Task Distribution

| Section | Tasks | Complexity |
|---------|-------|------------|
| 1.1 Project Setup | 5 | Low |
| 1.2 Theme & Design | 6 | Low |
| 1.3 Navigation | 4 | Low |
| 1.4 Redux Store | 6 | Medium |
| 1.5 Types & Constants | 3 | Low |
| 1.6 Timer Engine | 5 | High |
| 1.7 UI Components | 4 | Medium |
| 1.8 Screens | 5 | Medium |
| 1.9 Local Storage | 5 | Low |
| 1.10 Polish | 7 | Medium |

**Critical Path:** 1.1 → 1.4 → 1.5 → 1.6 → 1.8

---

## Notes for Implementation

1. **Start with timer logic** - Get the core engine working before UI polish
2. **Test on real devices** - Simulators don't catch all issues
3. **Background handling is tricky** - iOS is especially restrictive
4. **Keep components small** - Easier to maintain and test later
