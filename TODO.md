# Egg Timer App - Project TODO

## Phase 1: Foundation MVP

### 1.1 Project Setup
- [x] Initialize Expo project with TypeScript
- [x] Configure ESLint + Prettier
- [x] Set up path aliases in tsconfig.json
- [x] Create directory structure
- [x] Install core dependencies

### 1.2 Theme & Design System
- [x] Create theme constants (colors)
- [x] Create typography scale
- [x] Create spacing constants
- [x] Build ThemeProvider with context
- [x] Create useTheme hook
- [x] Implement system theme detection

### 1.3 Navigation Setup
- [x] Create navigation types
- [x] Create RootNavigator
- [x] Create placeholder screens (Home, RecipeList, RecipeDetail, ActiveTimer, Settings)
- [x] Configure navigation theming

### 1.4 Redux Store Setup
- [x] Create store configuration
- [x] Create timerSlice
- [x] Create settingsSlice
- [x] Create recipesSlice
- [x] Configure Redux Persist with AsyncStorage
- [x] Create typed hooks (useAppSelector, useAppDispatch)

### 1.5 Core Types & Constants
- [x] Create core types (recipe, timer, settings, navigation)
- [x] Create built-in recipes data (6 recipes)
- [ ] Create timing calculation utilities (egg science)

### 1.6 Timer Engine
- [x] Create basic timer logic in ActiveTimerScreen
- [ ] Create useTimer hook (refactor from screen)
- [ ] Implement background timer handling
- [x] Create stage transition logic (manual/automatic/hybrid)
- [ ] Add sound alerts (expo-av)
- [ ] Add haptic feedback (expo-haptics)

### 1.7 UI Components
- [x] Create Text component
- [ ] Create Button component (primary, secondary, outline)
- [ ] Create Card component
- [ ] Create IconButton component
- [ ] Create TimerDisplay component (circular progress)
- [ ] Create StageIndicator component
- [ ] Create StageList component
- [ ] Create RecipeCard component
- [ ] Create SettingRow/Toggle/Picker components

### 1.8 Screens Implementation
- [x] HomeScreen (basic)
- [x] RecipeListScreen (basic)
- [x] RecipeDetailScreen (basic)
- [x] ActiveTimerScreen (basic)
- [x] SettingsScreen (basic)
- [ ] Polish HomeScreen UI
- [ ] Add search/filter to RecipeListScreen
- [ ] Improve ActiveTimerScreen visuals

### 1.9 Local Storage Integration
- [x] Configure AsyncStorage with Redux Persist
- [ ] Create storage service for non-Redux data
- [x] Implement settings persistence
- [x] Implement recipes persistence
- [ ] Add migration strategy for schema changes

### 1.10 Polish & Testing
- [ ] Add loading states
- [ ] Add error boundaries
- [ ] Test on iOS simulator
- [ ] Test on Android emulator
- [ ] Fix platform-specific issues
- [ ] Optimize performance
- [ ] Write README with setup instructions

---

## Phase 2: Backend & Auth

### 2.1 Backend Project Setup
- [ ] Create backend directory and initialize
- [ ] Install dependencies
- [ ] Configure TypeScript
- [ ] Create directory structure
- [ ] Create base Express app
- [ ] Configure npm scripts

### 2.2 Database Setup (Prisma + PostgreSQL)
- [ ] Initialize Prisma
- [ ] Configure database connection
- [ ] Define Prisma schema
- [ ] Push schema to database
- [ ] Create Prisma client singleton

### 2.3 Authentication System
- [ ] Create auth types
- [ ] Create auth utilities (hash, JWT)
- [ ] Create auth middleware
- [ ] Create auth service
- [ ] Create auth controller
- [ ] Create auth routes

### 2.4 Recipe API
- [ ] Create recipe service
- [ ] Create recipe controller
- [ ] Create recipe routes
- [ ] Add input validation

### 2.5 Settings & Sync API
- [ ] Create settings service
- [ ] Create sync service
- [ ] Create settings/sync controllers
- [ ] Create routes

### 2.6 Cooking History API
- [ ] Create history service
- [ ] Create history controller and routes

### 2.7 Error Handling & Logging
- [ ] Create custom error classes
- [ ] Create error handling middleware
- [ ] Add request logging
- [ ] Add request ID tracking

### 2.8 API Documentation (Swagger)
- [ ] Install swagger packages
- [ ] Configure Swagger
- [ ] Add JSDoc comments to routes
- [ ] Mount Swagger UI

### 2.9 Mobile App Integration
- [ ] Create API service in mobile app
- [ ] Create auth slice (Redux)
- [ ] Create auth screens (Login, Register)
- [ ] Implement sync logic
- [ ] Add auth navigation flow

### 2.10 Backend Deployment
- [ ] Set up Railway project
- [ ] Configure environment variables
- [ ] Set up PostgreSQL database
- [ ] Deploy and test

---

## Phase 3: Polish & Advanced

### 3.1 Push Notifications
- [ ] Configure Expo Notifications
- [ ] Request notification permissions
- [ ] Implement local notifications
- [ ] Schedule notifications for stages
- [ ] Handle notification interactions
- [ ] Test background behavior

### 3.2 Smart Egg Calculations
- [ ] Research egg cooking science
- [ ] Create calculation engine
- [ ] Create egg customization UI
- [ ] Update recipe detail screen
- [ ] Add altitude detection (optional)

### 3.3 Testing Suite
- [ ] Set up Jest for mobile app
- [ ] Configure Jest
- [ ] Write unit tests - Utils
- [ ] Write unit tests - Redux slices
- [ ] Write component tests
- [ ] Write integration tests
- [ ] Set up backend tests
- [ ] Write API tests
- [ ] Add test coverage reporting

### 3.4 CI/CD Pipeline
- [ ] Create GitHub repository
- [ ] Create mobile CI workflow
- [ ] Create backend CI workflow
- [ ] Create backend CD workflow
- [ ] Add status badges to README

### 3.5 Statistics & History
- [ ] Create history tracking
- [ ] Create StatsScreen
- [ ] Create stats visualization
- [ ] Add cooking history list
- [ ] Implement streak tracking

### 3.6 Recipe Sharing
- [ ] Add share button
- [ ] Create shareable link generation
- [ ] Create public recipe endpoint
- [ ] Handle deep links
- [ ] Add export/import as JSON

### 3.7 Animations & Polish
- [ ] Install Reanimated
- [ ] Animate timer display
- [ ] Animate stage transitions
- [ ] Add micro-interactions
- [ ] Create completion celebration
- [ ] Add loading skeletons

### 3.8 Accessibility
- [ ] Add accessibilityLabel to elements
- [ ] Add accessibilityHint
- [ ] Ensure proper accessibilityRole
- [ ] Test with screen readers
- [ ] Ensure color contrast
- [ ] Support dynamic font sizes
- [ ] Add reduce motion support

### 3.9 Final Polish & Documentation
- [ ] Write comprehensive README
- [ ] Create demo video/GIF
- [ ] Add app screenshots
- [ ] Create architecture diagram
- [ ] Clean up code comments
- [ ] Remove console.logs
- [ ] Final code review
- [ ] Performance audit
