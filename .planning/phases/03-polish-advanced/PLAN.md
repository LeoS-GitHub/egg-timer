# Phase 3: Polish & Advanced Features

## Objective
Add professional-grade features that differentiate your portfolio: push notifications, comprehensive testing, CI/CD, advanced egg calculations, and polished UX. This phase transforms a good project into an impressive one.

## Deliverables
- Push notifications (background timer alerts)
- Smart egg calculations (size, temp, altitude)
- Comprehensive test suite
- CI/CD pipeline
- Cooking statistics & history
- Recipe sharing
- Smooth animations
- Accessibility features

---

## Task Breakdown

### 3.1 Push Notifications
**Goal:** Timer alerts work even when app is backgrounded/closed

#### Tasks:
- [ ] **3.1.1** Configure Expo Notifications
  ```bash
  npx expo install expo-notifications expo-device expo-constants
  ```
- [ ] **3.1.2** Request notification permissions
  ```typescript
  // src/services/notifications.ts
  export const requestPermissions = async (): Promise<boolean>
  export const getExpoPushToken = async (): Promise<string>
  ```
- [ ] **3.1.3** Implement local notifications
  ```typescript
  export const scheduleTimerNotification = async (
    title: string,
    body: string,
    triggerSeconds: number
  ): Promise<string>

  export const cancelNotification = async (id: string)
  export const cancelAllNotifications = async ()
  ```
- [ ] **3.1.4** Schedule notifications for each stage
  ```typescript
  // When timer starts:
  // - Schedule notification for stage 1 completion
  // - Schedule notification for stage 2 completion
  // - etc.
  ```
- [ ] **3.1.5** Handle notification interactions
  ```typescript
  // When user taps notification:
  // - Open app to ActiveTimerScreen
  // - Show current stage status
  ```
- [ ] **3.1.6** Implement notification sounds
  - Default alarm sound
  - Custom sounds (optional)
- [ ] **3.1.7** Test background behavior
  - App backgrounded
  - App killed
  - Device locked

#### Verification:
- Notifications fire at correct times
- Tapping notification opens app correctly
- Works with app backgrounded
- Works with app killed (iOS limitations apply)

---

### 3.2 Smart Egg Calculations
**Goal:** Accurate cooking times based on egg parameters

#### Tasks:
- [ ] **3.2.1** Research egg cooking science
  - Size affects mass and cook time
  - Starting temp affects initial heat absorption
  - Altitude affects boiling point
- [ ] **3.2.2** Create calculation engine
  ```typescript
  // src/utils/eggScience.ts

  // Base times (large egg, room temp, sea level)
  const BASE_TIMES = {
    soft: 360,    // 6 minutes
    medium: 480,  // 8 minutes
    hard: 720,    // 12 minutes
  };

  // Size multipliers
  const SIZE_MULTIPLIERS = {
    small: 0.85,
    medium: 0.92,
    large: 1.0,
    jumbo: 1.15,
  };

  // Temperature adjustments (seconds to add)
  const TEMP_ADJUSTMENTS = {
    fridge: 60,   // Add 1 minute for cold eggs
    room: 0,
  };

  // Altitude adjustment
  // Water boils at lower temps at altitude
  // Every 150m above sea level, add ~3% cook time
  function altitudeMultiplier(altitudeMeters: number): number {
    return 1 + (altitudeMeters / 150) * 0.03;
  }

  export function calculateCookTime(
    doneness: 'soft' | 'medium' | 'hard',
    size: 'small' | 'medium' | 'large' | 'jumbo',
    startTemp: 'fridge' | 'room',
    altitudeMeters: number
  ): number {
    const base = BASE_TIMES[doneness];
    const sizeAdjusted = base * SIZE_MULTIPLIERS[size];
    const tempAdjusted = sizeAdjusted + TEMP_ADJUSTMENTS[startTemp];
    const altitudeAdjusted = tempAdjusted * altitudeMultiplier(altitudeMeters);

    return Math.round(altitudeAdjusted);
  }
  ```
- [ ] **3.2.3** Create egg customization UI
  ```typescript
  // Components:
  // - EggSizeSelector (visual egg sizes)
  // - TempSelector (fridge/room icons)
  // - DonenessSelector (soft/medium/hard with yolk visuals)
  // - AltitudeInput (in settings)
  ```
- [ ] **3.2.4** Update recipe detail screen
  - Show adjusted cook time
  - Explain adjustments ("Adding 1 min for cold eggs")
- [ ] **3.2.5** Create altitude detection (optional)
  ```typescript
  // Use device location to estimate altitude
  // Or let user input manually
  ```

#### Verification:
- Times adjust correctly for all parameters
- UI clearly shows current settings
- Explanations help users understand

---

### 3.3 Testing Suite
**Goal:** Comprehensive tests demonstrating code quality

#### Tasks:
- [ ] **3.3.1** Set up Jest for mobile app
  ```bash
  npm install -D jest @testing-library/react-native @testing-library/jest-native
  npm install -D @types/jest ts-jest
  ```
- [ ] **3.3.2** Configure Jest
  ```javascript
  // jest.config.js
  module.exports = {
    preset: 'react-native',
    setupFilesAfterEnv: ['@testing-library/jest-native/extend-expect'],
    transformIgnorePatterns: [
      'node_modules/(?!(react-native|@react-native|expo|@expo|...)/)',
    ],
  };
  ```
- [ ] **3.3.3** Write unit tests - Utils
  ```typescript
  // __tests__/utils/eggScience.test.ts
  describe('calculateCookTime', () => {
    it('returns base time for default params', () => {...});
    it('adjusts for small eggs', () => {...});
    it('adjusts for cold eggs', () => {...});
    it('adjusts for altitude', () => {...});
    it('combines all adjustments', () => {...});
  });
  ```
- [ ] **3.3.4** Write unit tests - Redux slices
  ```typescript
  // __tests__/store/timerSlice.test.ts
  describe('timerSlice', () => {
    it('starts timer correctly', () => {...});
    it('pauses timer correctly', () => {...});
    it('advances to next stage', () => {...});
    // ...
  });
  ```
- [ ] **3.3.5** Write component tests
  ```typescript
  // __tests__/components/TimerDisplay.test.tsx
  describe('TimerDisplay', () => {
    it('renders remaining time', () => {...});
    it('shows correct format (mm:ss)', () => {...});
    it('changes color when low time', () => {...});
  });
  ```
- [ ] **3.3.6** Write integration tests
  ```typescript
  // __tests__/integration/timerFlow.test.tsx
  describe('Timer Flow', () => {
    it('completes full recipe flow', async () => {
      // Start recipe
      // Wait for stage 1
      // Advance to stage 2
      // Complete recipe
    });
  });
  ```
- [ ] **3.3.7** Set up backend tests
  ```bash
  cd backend
  npm install -D jest supertest @types/jest @types/supertest ts-jest
  ```
- [ ] **3.3.8** Write API tests
  ```typescript
  // __tests__/auth.test.ts
  describe('Auth API', () => {
    it('registers new user', async () => {...});
    it('rejects duplicate email', async () => {...});
    it('logs in with correct credentials', async () => {...});
    it('rejects wrong password', async () => {...});
    // ...
  });

  // __tests__/recipes.test.ts
  describe('Recipes API', () => {
    it('creates recipe for authenticated user', async () => {...});
    it('rejects unauthenticated requests', async () => {...});
    // ...
  });
  ```
- [ ] **3.3.9** Add test coverage reporting
  ```json
  // package.json
  "jest": {
    "collectCoverageFrom": ["src/**/*.{ts,tsx}"],
    "coverageThreshold": {
      "global": {
        "branches": 70,
        "functions": 70,
        "lines": 70,
        "statements": 70
      }
    }
  }
  ```
- [ ] **3.3.10** Set up E2E tests with Detox (optional but impressive)
  ```bash
  npm install -D detox @types/detox
  ```

#### Verification:
- All tests pass
- Coverage > 70%
- Tests run in CI

---

### 3.4 CI/CD Pipeline
**Goal:** Automated testing and deployment

#### Tasks:
- [ ] **3.4.1** Create GitHub repository
- [ ] **3.4.2** Create mobile CI workflow
  ```yaml
  # .github/workflows/mobile-ci.yml
  name: Mobile CI

  on:
    push:
      branches: [main]
      paths: ['mobile/**']
    pull_request:
      branches: [main]
      paths: ['mobile/**']

  jobs:
    test:
      runs-on: ubuntu-latest
      defaults:
        run:
          working-directory: mobile

      steps:
        - uses: actions/checkout@v4
        - uses: actions/setup-node@v4
          with:
            node-version: '20'
            cache: 'npm'
            cache-dependency-path: mobile/package-lock.json

        - run: npm ci
        - run: npm run lint
        - run: npm run typecheck
        - run: npm test -- --coverage

        - uses: codecov/codecov-action@v3
          with:
            directory: mobile/coverage
  ```
- [ ] **3.4.3** Create backend CI workflow
  ```yaml
  # .github/workflows/backend-ci.yml
  name: Backend CI

  on:
    push:
      branches: [main]
      paths: ['backend/**']
    pull_request:
      branches: [main]
      paths: ['backend/**']

  jobs:
    test:
      runs-on: ubuntu-latest
      defaults:
        run:
          working-directory: backend

      services:
        postgres:
          image: postgres:15
          env:
            POSTGRES_USER: test
            POSTGRES_PASSWORD: test
            POSTGRES_DB: egg_timer_test
          ports:
            - 5432:5432
          options: >-
            --health-cmd pg_isready
            --health-interval 10s
            --health-timeout 5s
            --health-retries 5

      steps:
        - uses: actions/checkout@v4
        - uses: actions/setup-node@v4
          with:
            node-version: '20'

        - run: npm ci
        - run: npm run lint
        - run: npm run typecheck
        - run: npx prisma generate
        - run: npm test
          env:
            DATABASE_URL: postgresql://test:test@localhost:5432/egg_timer_test
            JWT_SECRET: test-secret
            JWT_REFRESH_SECRET: test-refresh-secret
  ```
- [ ] **3.4.4** Create backend CD workflow
  ```yaml
  # .github/workflows/backend-deploy.yml
  name: Deploy Backend

  on:
    push:
      branches: [main]
      paths: ['backend/**']

  jobs:
    deploy:
      runs-on: ubuntu-latest
      steps:
        - uses: actions/checkout@v4

        # Railway deployment
        - uses: railwayapp/railway-deploy@v1
          with:
            service: backend
          env:
            RAILWAY_TOKEN: ${{ secrets.RAILWAY_TOKEN }}
  ```
- [ ] **3.4.5** Create Expo EAS build workflow (optional)
  ```yaml
  # .github/workflows/mobile-build.yml
  name: Build Mobile

  on:
    push:
      tags: ['v*']

  jobs:
    build:
      runs-on: ubuntu-latest
      steps:
        - uses: actions/checkout@v4
        - uses: expo/expo-github-action@v8
          with:
            eas-version: latest
            token: ${{ secrets.EXPO_TOKEN }}

        - run: npm ci
          working-directory: mobile

        - run: eas build --platform all --non-interactive
          working-directory: mobile
  ```
- [ ] **3.4.6** Add status badges to README
  ```markdown
  ![Mobile CI](https://github.com/user/egg-timer/workflows/Mobile%20CI/badge.svg)
  ![Backend CI](https://github.com/user/egg-timer/workflows/Backend%20CI/badge.svg)
  [![codecov](https://codecov.io/gh/user/egg-timer/branch/main/graph/badge.svg)](https://codecov.io/gh/user/egg-timer)
  ```

#### Verification:
- CI runs on every push/PR
- Tests must pass to merge
- Backend auto-deploys on main
- Badges show passing status

---

### 3.5 Statistics & History
**Goal:** Track cooking sessions and show insights

#### Tasks:
- [ ] **3.5.1** Create history tracking
  ```typescript
  // When recipe completes:
  // - Record to local SQLite
  // - Sync to backend (if authenticated)
  ```
- [ ] **3.5.2** Create StatsScreen
  ```typescript
  // src/screens/StatsScreen.tsx
  // - Total eggs cooked
  // - Favorite recipe
  // - Cooking streak
  // - Eggs per week chart
  // - Most cooked doneness
  ```
- [ ] **3.5.3** Create stats visualization
  - Simple bar chart (eggs per day this week)
  - Achievement badges (10 eggs, 50 eggs, 100 eggs)
- [ ] **3.5.4** Add cooking history list
  ```typescript
  // src/screens/HistoryScreen.tsx
  // - List of past cooking sessions
  // - Date, recipe name, duration
  // - Tap to view details
  ```
- [ ] **3.5.5** Implement streak tracking
  - Days in a row with at least one cook
  - Longest streak record

#### Verification:
- History records correctly
- Stats calculate accurately
- Syncs with backend

---

### 3.6 Recipe Sharing
**Goal:** Share custom recipes with others

#### Tasks:
- [ ] **3.6.1** Add share button to recipe detail
- [ ] **3.6.2** Create shareable link generation
  ```typescript
  // Generate: https://eggtimer.app/recipe/abc123
  // Or deep link: eggtimer://recipe/abc123
  ```
- [ ] **3.6.3** Create public recipe endpoint (backend)
  ```typescript
  // GET /api/recipes/public/:id
  // Returns recipe without auth (if isPublic: true)
  ```
- [ ] **3.6.4** Handle deep links in app
  ```typescript
  // When opening shared link:
  // - Fetch recipe from API
  // - Show preview
  // - Option to save locally
  ```
- [ ] **3.6.5** Add export/import as JSON
  - Backup recipes to file
  - Import from file

#### Verification:
- Can share recipe link
- Recipient can view and save recipe
- Export/import works

---

### 3.7 Animations & Polish
**Goal:** Smooth, delightful user experience

#### Tasks:
- [ ] **3.7.1** Install Reanimated
  ```bash
  npx expo install react-native-reanimated
  ```
- [ ] **3.7.2** Animate timer display
  - Pulse animation when timer is running
  - Shake animation when time is low
  - Celebration animation on completion
- [ ] **3.7.3** Animate stage transitions
  - Slide current stage out
  - Slide next stage in
  - Progress indicator animation
- [ ] **3.7.4** Add micro-interactions
  - Button press feedback
  - Toggle switch animations
  - List item slide-in
- [ ] **3.7.5** Create completion celebration
  - Confetti or egg-themed animation
  - Success sound
- [ ] **3.7.6** Add loading skeletons
  - Shimmer effect while loading

#### Verification:
- Animations run at 60fps
- Animations feel natural, not distracting
- Works on both platforms

---

### 3.8 Accessibility
**Goal:** App usable by everyone

#### Tasks:
- [ ] **3.8.1** Add accessibilityLabel to all interactive elements
- [ ] **3.8.2** Add accessibilityHint where helpful
- [ ] **3.8.3** Ensure proper accessibilityRole
- [ ] **3.8.4** Test with VoiceOver (iOS) and TalkBack (Android)
- [ ] **3.8.5** Ensure sufficient color contrast
- [ ] **3.8.6** Support dynamic font sizes
- [ ] **3.8.7** Add reduce motion support
  ```typescript
  import { AccessibilityInfo } from 'react-native';

  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduceMotion);
  }, []);
  ```

#### Verification:
- App navigable with screen reader
- All elements announced correctly
- Contrast ratio >= 4.5:1

---

### 3.9 Final Polish & Documentation
**Goal:** Portfolio-ready presentation

#### Tasks:
- [ ] **3.9.1** Write comprehensive README
  ```markdown
  # Egg Timer

  A mobile app for perfectly cooked eggs, every time.

  ![Demo GIF]

  ## Features
  - Multi-stage recipe timers
  - Smart timing calculations
  - Offline-first with cloud sync
  - Push notifications

  ## Tech Stack
  [Table of technologies]

  ## Getting Started
  [Setup instructions]

  ## Architecture
  [High-level overview]

  ## API Documentation
  [Link to Swagger docs]

  ## Testing
  [How to run tests]

  ## Deployment
  [CI/CD explanation]
  ```
- [ ] **3.9.2** Create demo video/GIF
- [ ] **3.9.3** Add app screenshots to README
- [ ] **3.9.4** Create architecture diagram
- [ ] **3.9.5** Clean up code comments
- [ ] **3.9.6** Remove console.logs
- [ ] **3.9.7** Final code review pass
- [ ] **3.9.8** Performance audit
  - Check bundle size
  - Profile render performance
  - Check memory usage

#### Verification:
- README is comprehensive
- Demo clearly shows features
- Code is clean and professional

---

## Completion Criteria

### Features
- [ ] Push notifications work in background
- [ ] Egg calculations adjust for all parameters
- [ ] Statistics track cooking history
- [ ] Recipe sharing works
- [ ] Animations are smooth

### Quality
- [ ] Test coverage > 70%
- [ ] All CI checks pass
- [ ] Accessibility audit passes
- [ ] No console errors/warnings

### Portfolio
- [ ] Professional README
- [ ] Demo video/screenshots
- [ ] Clean git history
- [ ] Deployed and accessible

---

## Priority Order

If time is limited, prioritize in this order:

1. **3.1 Push Notifications** - Essential for timer app
2. **3.3 Testing Suite** - High employer value
3. **3.4 CI/CD Pipeline** - High employer value
4. **3.2 Smart Egg Calculations** - Differentiator
5. **3.9 Documentation** - Portfolio essential
6. **3.5 Statistics** - Nice to have
7. **3.7 Animations** - Nice to have
8. **3.6 Recipe Sharing** - Nice to have
9. **3.8 Accessibility** - Good practice

---

## Notes for Implementation

1. **Push notifications are tricky** - Test thoroughly on real devices
2. **Tests are employer magnets** - Even 70% coverage impresses
3. **CI badges signal professionalism** - Add them to README
4. **Don't over-animate** - Subtle > flashy
5. **Accessibility is often overlooked** - Easy differentiator
