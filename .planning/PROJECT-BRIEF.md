# Egg Timer Mobile App - Project Brief

## Overview
A mobile egg timer application built to showcase full-stack development skills for job search purposes. The app features multi-stage recipe timers with smart egg cooking calculations.

## Target Audience
- Primary: Employers reviewing portfolio
- Secondary: Actual users who want perfectly cooked eggs

## Tech Stack

| Layer | Technology | Justification |
|-------|------------|---------------|
| **Mobile** | React Native + Expo + TypeScript | Cross-platform, industry standard, type safety |
| **Local Storage** | SQLite (expo-sqlite) | Offline-first architecture |
| **State Management** | Redux Toolkit + Redux Persist | Complex timer state, persistence |
| **Backend** | Express.js + TypeScript | Full-stack demonstration |
| **Database** | PostgreSQL | Modern, robust, employer-preferred |
| **Auth** | JWT + bcrypt | Self-built auth shows understanding |
| **Push Notifications** | Expo Notifications + FCM | Background timer alerts |
| **Testing** | Jest + React Native Testing Library + Detox | Comprehensive test coverage |
| **CI/CD** | GitHub Actions | Automated pipeline |
| **Hosting** | Railway (backend) / Expo EAS (mobile) | Easy deployment |

## Architecture Principles

### Offline-First
- All core functionality works without internet
- Local SQLite stores recipes, settings, history
- Backend sync is optional enhancement

### Multi-Stage Timer System
```
Recipe
├── Stage 1: Boil Water (variable time)
├── Stage 2: Lower Eggs (30 seconds)
├── Stage 3: Cook Eggs (time based on doneness)
└── Stage 4: Ice Bath (2 minutes)
```

### User Progression Modes
1. **Manual** - Button to proceed to next stage
2. **Automatic** - Auto-advance when timer completes
3. **Hybrid** - Auto-advance with pause option

## Feature Roadmap

### Phase 1: Foundation MVP (Priority: Ship Fast)
- [ ] Project setup (React Native + Expo + TypeScript)
- [ ] Core timer engine (multi-stage support)
- [ ] Pre-built egg recipes (soft, medium, hard boiled, etc.)
- [ ] Basic UI with timer display
- [ ] Local storage for settings
- [ ] Sound/vibration alerts
- [ ] Light/Dark theme

### Phase 2: Backend & Auth (Priority: Full-Stack Demo)
- [ ] Express.js API setup with TypeScript
- [ ] PostgreSQL database schema
- [ ] User registration/login (JWT)
- [ ] Custom recipe CRUD endpoints
- [ ] Cloud sync for user data
- [ ] API documentation (Swagger)

### Phase 3: Polish & Advanced (Priority: Differentiation)
- [ ] Push notifications (background timers)
- [ ] Egg customization (size, temp, altitude)
- [ ] Testing suite (unit, integration, E2E)
- [ ] CI/CD pipeline
- [ ] Statistics/history tracking
- [ ] Recipe sharing
- [ ] Animations (Reanimated)
- [ ] Accessibility features

## Data Models

### Recipe
```typescript
interface Recipe {
  id: string;
  name: string;
  description: string;
  imageUrl?: string;
  stages: Stage[];
  eggSize: 'small' | 'medium' | 'large' | 'jumbo';
  startingTemp: 'fridge' | 'room';
  doneness: 'soft' | 'medium' | 'hard';
  isBuiltIn: boolean;
  isCustom: boolean;
  createdBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

interface Stage {
  id: string;
  name: string;
  description: string;
  durationSeconds: number;
  isDynamic: boolean; // Time calculated based on egg params
  order: number;
}
```

### User Settings
```typescript
interface UserSettings {
  timerProgression: 'manual' | 'automatic' | 'hybrid';
  defaultEggSize: 'small' | 'medium' | 'large' | 'jumbo';
  defaultStartingTemp: 'fridge' | 'room';
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  selectedAlarmSound: string;
  theme: 'light' | 'dark' | 'system';
  altitudeMeters: number;
}
```

### Timer State
```typescript
interface TimerState {
  activeRecipeId: string | null;
  currentStageIndex: number;
  remainingSeconds: number;
  isPaused: boolean;
  isComplete: boolean;
  startedAt: Date | null;
}
```

## Directory Structure (Target)

```
egg-timer/
├── mobile/                    # React Native app
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   ├── screens/           # Screen components
│   │   ├── navigation/        # React Navigation setup
│   │   ├── store/             # Redux store, slices
│   │   ├── hooks/             # Custom hooks
│   │   ├── services/          # API, storage, notifications
│   │   ├── utils/             # Helpers, calculations
│   │   ├── types/             # TypeScript types
│   │   ├── constants/         # App constants, recipes
│   │   └── theme/             # Theming
│   ├── assets/                # Images, sounds
│   ├── __tests__/             # Tests
│   └── app.json               # Expo config
│
├── backend/                   # Express.js API
│   ├── src/
│   │   ├── controllers/       # Route handlers
│   │   ├── routes/            # API routes
│   │   ├── models/            # Database models
│   │   ├── middleware/        # Auth, validation
│   │   ├── services/          # Business logic
│   │   ├── utils/             # Helpers
│   │   └── types/             # TypeScript types
│   ├── prisma/                # Prisma schema & migrations
│   └── __tests__/             # Tests
│
├── shared/                    # Shared types/utils
│   └── types/
│
├── .planning/                 # Project plans
├── .github/                   # CI/CD workflows
└── README.md
```

## Success Criteria

### For Employers (Portfolio)
- [ ] Clean, well-organized codebase
- [ ] TypeScript throughout with proper typing
- [ ] Comprehensive README with setup instructions
- [ ] Working demo (deployed or video)
- [ ] Test coverage > 70%
- [ ] CI/CD pipeline passing
- [ ] API documentation
- [ ] Mobile app on TestFlight/Play Store (optional)

### For Users (Functionality)
- [ ] Timers work reliably (including background)
- [ ] Offline functionality
- [ ] Intuitive UI
- [ ] Accurate egg timing calculations
- [ ] Customizable experience

## Risk Mitigation

| Risk | Mitigation |
|------|------------|
| Background timers on iOS | Use local notifications, test thoroughly |
| Scope creep | Stick to phases, MVP first |
| Time pressure | Phase 1 alone is portfolio-worthy |
| Complex state | Redux Toolkit simplifies, test early |

## Next Steps
1. Review and approve this brief
2. Begin Phase 1 implementation
3. Iterate based on progress
