# Phase 2: Backend & Authentication

## Objective
Build a full Express.js backend with PostgreSQL, implement JWT authentication, and add cloud sync functionality. This demonstrates full-stack capabilities to employers.

## Deliverables
- Express.js API with TypeScript
- PostgreSQL database with Prisma ORM
- User registration and login
- JWT authentication with refresh tokens
- Custom recipe CRUD API
- Cloud sync for user data
- Swagger API documentation

---

## Task Breakdown

### 2.1 Backend Project Setup
**Goal:** Initialize Express.js project with proper tooling

#### Tasks:
- [ ] **2.1.1** Create backend directory and initialize
  ```bash
  mkdir backend && cd backend
  npm init -y
  ```
- [ ] **2.1.2** Install dependencies
  ```bash
  npm install express cors helmet morgan dotenv
  npm install @prisma/client jsonwebtoken bcrypt uuid
  npm install -D typescript ts-node nodemon @types/node
  npm install -D @types/express @types/cors @types/jsonwebtoken @types/bcrypt
  npm install -D prisma eslint prettier
  ```
- [ ] **2.1.3** Configure TypeScript
  ```json
  // tsconfig.json
  {
    "compilerOptions": {
      "target": "ES2020",
      "module": "commonjs",
      "lib": ["ES2020"],
      "outDir": "./dist",
      "rootDir": "./src",
      "strict": true,
      "esModuleInterop": true,
      "skipLibCheck": true,
      "forceConsistentCasingInFileNames": true,
      "resolveJsonModule": true
    },
    "include": ["src/**/*"],
    "exclude": ["node_modules", "dist"]
  }
  ```
- [ ] **2.1.4** Create directory structure
  ```
  backend/
  ├── src/
  │   ├── controllers/
  │   ├── routes/
  │   ├── middleware/
  │   ├── services/
  │   ├── utils/
  │   ├── types/
  │   └── index.ts
  ├── prisma/
  │   └── schema.prisma
  └── .env
  ```
- [ ] **2.1.5** Create base Express app
  ```typescript
  // src/index.ts
  import express from 'express';
  import cors from 'cors';
  import helmet from 'helmet';
  import morgan from 'morgan';

  const app = express();

  app.use(helmet());
  app.use(cors());
  app.use(morgan('dev'));
  app.use(express.json());

  app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
  ```
- [ ] **2.1.6** Configure npm scripts
  ```json
  {
    "scripts": {
      "dev": "nodemon src/index.ts",
      "build": "tsc",
      "start": "node dist/index.js",
      "db:push": "prisma db push",
      "db:generate": "prisma generate",
      "db:studio": "prisma studio"
    }
  }
  ```

#### Verification:
- `npm run dev` starts server
- `/health` endpoint returns `{ status: 'ok' }`

---

### 2.2 Database Setup (Prisma + PostgreSQL)
**Goal:** Define database schema and set up Prisma

#### Tasks:
- [ ] **2.2.1** Initialize Prisma
  ```bash
  npx prisma init
  ```
- [ ] **2.2.2** Configure database connection
  ```env
  # .env
  DATABASE_URL="postgresql://user:password@localhost:5432/egg_timer?schema=public"
  ```
- [ ] **2.2.3** Define Prisma schema
  ```prisma
  // prisma/schema.prisma
  generator client {
    provider = "prisma-client-js"
  }

  datasource db {
    provider = "postgresql"
    url      = env("DATABASE_URL")
  }

  model User {
    id            String    @id @default(uuid())
    email         String    @unique
    passwordHash  String
    createdAt     DateTime  @default(now())
    updatedAt     DateTime  @updatedAt

    recipes       Recipe[]
    settings      UserSettings?
    refreshTokens RefreshToken[]
    cookingHistory CookingHistory[]
  }

  model UserSettings {
    id                String   @id @default(uuid())
    userId            String   @unique
    user              User     @relation(fields: [userId], references: [id], onDelete: Cascade)

    timerProgression  String   @default("automatic") // manual, automatic, hybrid
    defaultEggSize    String   @default("large")
    defaultStartTemp  String   @default("fridge")
    soundEnabled      Boolean  @default(true)
    vibrationEnabled  Boolean  @default(true)
    theme             String   @default("system")
    altitudeMeters    Int      @default(0)

    updatedAt         DateTime @updatedAt
  }

  model Recipe {
    id          String   @id @default(uuid())
    userId      String
    user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)

    name        String
    description String?
    imageUrl    String?
    eggSize     String   @default("large")
    startTemp   String   @default("fridge")
    doneness    String   @default("medium")
    isPublic    Boolean  @default(false)

    stages      Stage[]
    cookingHistory CookingHistory[]

    createdAt   DateTime @default(now())
    updatedAt   DateTime @updatedAt
  }

  model Stage {
    id          String  @id @default(uuid())
    recipeId    String
    recipe      Recipe  @relation(fields: [recipeId], references: [id], onDelete: Cascade)

    name        String
    description String?
    durationSec Int
    isDynamic   Boolean @default(false)
    order       Int
  }

  model RefreshToken {
    id        String   @id @default(uuid())
    userId    String
    user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
    token     String   @unique
    expiresAt DateTime
    createdAt DateTime @default(now())
  }

  model CookingHistory {
    id          String   @id @default(uuid())
    userId      String
    user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)
    recipeId    String?
    recipe      Recipe?  @relation(fields: [recipeId], references: [id], onDelete: SetNull)

    recipeName  String   // Denormalized for history
    completedAt DateTime @default(now())
    durationSec Int
  }
  ```
- [ ] **2.2.4** Push schema to database
  ```bash
  npx prisma db push
  npx prisma generate
  ```
- [ ] **2.2.5** Create Prisma client singleton
  ```typescript
  // src/utils/prisma.ts
  import { PrismaClient } from '@prisma/client';

  const prisma = new PrismaClient();
  export default prisma;
  ```

#### Verification:
- `npx prisma studio` shows tables
- Can connect to database

---

### 2.3 Authentication System
**Goal:** Implement secure JWT authentication with refresh tokens

#### Tasks:
- [ ] **2.3.1** Create auth types
  ```typescript
  // src/types/auth.ts
  export interface TokenPayload {
    userId: string;
    email: string;
  }

  export interface AuthTokens {
    accessToken: string;
    refreshToken: string;
  }
  ```
- [ ] **2.3.2** Create auth utilities
  ```typescript
  // src/utils/auth.ts
  import jwt from 'jsonwebtoken';
  import bcrypt from 'bcrypt';

  export const hashPassword = (password: string): Promise<string>
  export const comparePassword = (password: string, hash: string): Promise<boolean>
  export const generateAccessToken = (payload: TokenPayload): string
  export const generateRefreshToken = (): string
  export const verifyAccessToken = (token: string): TokenPayload
  ```
- [ ] **2.3.3** Create auth middleware
  ```typescript
  // src/middleware/auth.ts
  export const authenticate = async (req, res, next) => {
    // Extract Bearer token
    // Verify JWT
    // Attach user to request
    // Handle errors
  };
  ```
- [ ] **2.3.4** Create auth service
  ```typescript
  // src/services/authService.ts
  export const register = async (email: string, password: string)
  export const login = async (email: string, password: string)
  export const refreshTokens = async (refreshToken: string)
  export const logout = async (refreshToken: string)
  export const logoutAll = async (userId: string)
  ```
- [ ] **2.3.5** Create auth controller
  ```typescript
  // src/controllers/authController.ts
  export const registerHandler = async (req, res)
  export const loginHandler = async (req, res)
  export const refreshHandler = async (req, res)
  export const logoutHandler = async (req, res)
  export const meHandler = async (req, res)
  ```
- [ ] **2.3.6** Create auth routes
  ```typescript
  // src/routes/auth.ts
  router.post('/register', registerHandler);
  router.post('/login', loginHandler);
  router.post('/refresh', refreshHandler);
  router.post('/logout', authenticate, logoutHandler);
  router.get('/me', authenticate, meHandler);
  ```

#### Verification:
- Can register new user
- Can login and receive tokens
- Can refresh access token
- Protected routes require valid token
- Invalid/expired tokens rejected

---

### 2.4 Recipe API
**Goal:** CRUD endpoints for custom recipes

#### Tasks:
- [ ] **2.4.1** Create recipe service
  ```typescript
  // src/services/recipeService.ts
  export const createRecipe = async (userId: string, data: CreateRecipeDTO)
  export const getRecipeById = async (recipeId: string, userId: string)
  export const getUserRecipes = async (userId: string)
  export const updateRecipe = async (recipeId: string, userId: string, data: UpdateRecipeDTO)
  export const deleteRecipe = async (recipeId: string, userId: string)
  ```
- [ ] **2.4.2** Create recipe controller
  ```typescript
  // src/controllers/recipeController.ts
  export const createRecipeHandler = async (req, res)
  export const getRecipesHandler = async (req, res)
  export const getRecipeHandler = async (req, res)
  export const updateRecipeHandler = async (req, res)
  export const deleteRecipeHandler = async (req, res)
  ```
- [ ] **2.4.3** Create recipe routes
  ```typescript
  // src/routes/recipes.ts
  router.post('/', authenticate, createRecipeHandler);
  router.get('/', authenticate, getRecipesHandler);
  router.get('/:id', authenticate, getRecipeHandler);
  router.put('/:id', authenticate, updateRecipeHandler);
  router.delete('/:id', authenticate, deleteRecipeHandler);
  ```
- [ ] **2.4.4** Add input validation (express-validator or zod)
  ```typescript
  // src/middleware/validation.ts
  export const validateRecipeCreate = [...]
  export const validateRecipeUpdate = [...]
  ```

#### Verification:
- Can create recipe with stages
- Can list user's recipes
- Can update own recipes
- Can delete own recipes
- Cannot access other users' recipes

---

### 2.5 Settings & Sync API
**Goal:** API for user settings and data sync

#### Tasks:
- [ ] **2.5.1** Create settings service
  ```typescript
  // src/services/settingsService.ts
  export const getSettings = async (userId: string)
  export const updateSettings = async (userId: string, data: UpdateSettingsDTO)
  ```
- [ ] **2.5.2** Create sync service
  ```typescript
  // src/services/syncService.ts
  export const getSyncData = async (userId: string, since?: Date)
  export const pushSyncData = async (userId: string, data: SyncPayload)
  ```
- [ ] **2.5.3** Create settings/sync controllers
- [ ] **2.5.4** Create routes
  ```typescript
  // Settings
  router.get('/settings', authenticate, getSettingsHandler);
  router.put('/settings', authenticate, updateSettingsHandler);

  // Sync
  router.get('/sync', authenticate, getSyncHandler);
  router.post('/sync', authenticate, pushSyncHandler);
  ```

#### Verification:
- Can get/update settings
- Sync endpoint returns all user data
- Sync respects `since` parameter for delta sync

---

### 2.6 Cooking History API
**Goal:** Track cooking sessions for statistics

#### Tasks:
- [ ] **2.6.1** Create history service
  ```typescript
  // src/services/historyService.ts
  export const recordCookingSession = async (userId: string, data: CookingSessionDTO)
  export const getHistory = async (userId: string, limit?: number)
  export const getStats = async (userId: string)
  ```
- [ ] **2.6.2** Create history controller and routes
  ```typescript
  router.post('/history', authenticate, recordSessionHandler);
  router.get('/history', authenticate, getHistoryHandler);
  router.get('/stats', authenticate, getStatsHandler);
  ```

#### Verification:
- Can record completed cooking sessions
- Can retrieve cooking history
- Stats calculated correctly

---

### 2.7 Error Handling & Logging
**Goal:** Robust error handling and request logging

#### Tasks:
- [ ] **2.7.1** Create custom error classes
  ```typescript
  // src/utils/errors.ts
  export class AppError extends Error {
    statusCode: number;
    isOperational: boolean;
  }

  export class NotFoundError extends AppError {}
  export class UnauthorizedError extends AppError {}
  export class ValidationError extends AppError {}
  ```
- [ ] **2.7.2** Create error handling middleware
  ```typescript
  // src/middleware/errorHandler.ts
  export const errorHandler = (err, req, res, next) => {
    // Log error
    // Send appropriate response
    // Don't leak stack traces in production
  };
  ```
- [ ] **2.7.3** Add request logging (morgan + custom)
- [ ] **2.7.4** Add request ID tracking

#### Verification:
- Errors return consistent format
- Stack traces hidden in production
- Requests logged with IDs

---

### 2.8 API Documentation (Swagger)
**Goal:** Interactive API documentation

#### Tasks:
- [ ] **2.8.1** Install swagger packages
  ```bash
  npm install swagger-ui-express swagger-jsdoc
  npm install -D @types/swagger-ui-express @types/swagger-jsdoc
  ```
- [ ] **2.8.2** Configure Swagger
  ```typescript
  // src/config/swagger.ts
  export const swaggerSpec = {
    openapi: '3.0.0',
    info: {
      title: 'Egg Timer API',
      version: '1.0.0',
      description: 'API for the Egg Timer mobile application',
    },
    // ...
  };
  ```
- [ ] **2.8.3** Add JSDoc comments to routes
- [ ] **2.8.4** Mount Swagger UI
  ```typescript
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  ```

#### Verification:
- `/api-docs` shows interactive documentation
- All endpoints documented
- Can test endpoints from docs

---

### 2.9 Mobile App Integration
**Goal:** Connect mobile app to backend

#### Tasks:
- [ ] **2.9.1** Create API service in mobile app
  ```typescript
  // mobile/src/services/api.ts
  const api = axios.create({
    baseURL: API_URL,
  });

  // Add auth interceptor
  // Add refresh token interceptor
  ```
- [ ] **2.9.2** Create auth slice (Redux)
  ```typescript
  // mobile/src/store/authSlice.ts
  // State: user, tokens, isAuthenticated, isLoading
  // Async thunks: login, register, logout, refreshTokens
  ```
- [ ] **2.9.3** Create auth screens
  - LoginScreen
  - RegisterScreen
  - (Optional) ForgotPasswordScreen
- [ ] **2.9.4** Implement sync logic
  ```typescript
  // mobile/src/services/sync.ts
  export const syncToCloud = async ()
  export const syncFromCloud = async ()
  export const resolveConflicts = (local, remote)
  ```
- [ ] **2.9.5** Add auth navigation flow
  - Unauthenticated: Login/Register
  - Authenticated: Main app
  - Handle token expiration

#### Verification:
- Can register from mobile app
- Can login from mobile app
- Custom recipes sync to cloud
- Settings sync to cloud
- Works offline, syncs when online

---

### 2.10 Backend Deployment
**Goal:** Deploy backend to production

#### Tasks:
- [ ] **2.10.1** Set up Railway (or Render) project
- [ ] **2.10.2** Configure environment variables
  ```
  DATABASE_URL=...
  JWT_SECRET=...
  JWT_REFRESH_SECRET=...
  NODE_ENV=production
  ```
- [ ] **2.10.3** Set up PostgreSQL database (Railway/Supabase)
- [ ] **2.10.4** Configure build command
- [ ] **2.10.5** Deploy and test
- [ ] **2.10.6** Set up custom domain (optional)

#### Verification:
- Backend accessible via URL
- All endpoints working
- Database connected
- HTTPS enabled

---

## File Checklist

### Backend Files
```
backend/
├── src/
│   ├── controllers/
│   │   ├── authController.ts
│   │   ├── recipeController.ts
│   │   ├── settingsController.ts
│   │   ├── syncController.ts
│   │   └── historyController.ts
│   ├── routes/
│   │   ├── index.ts
│   │   ├── auth.ts
│   │   ├── recipes.ts
│   │   ├── settings.ts
│   │   ├── sync.ts
│   │   └── history.ts
│   ├── middleware/
│   │   ├── auth.ts
│   │   ├── errorHandler.ts
│   │   └── validation.ts
│   ├── services/
│   │   ├── authService.ts
│   │   ├── recipeService.ts
│   │   ├── settingsService.ts
│   │   ├── syncService.ts
│   │   └── historyService.ts
│   ├── utils/
│   │   ├── prisma.ts
│   │   ├── auth.ts
│   │   └── errors.ts
│   ├── types/
│   │   ├── auth.ts
│   │   ├── recipe.ts
│   │   └── express.d.ts
│   ├── config/
│   │   └── swagger.ts
│   └── index.ts
├── prisma/
│   └── schema.prisma
├── .env
├── .env.example
├── tsconfig.json
├── package.json
└── README.md
```

### Mobile App Additions
```
mobile/src/
├── screens/
│   ├── LoginScreen.tsx      (new)
│   ├── RegisterScreen.tsx   (new)
│   └── ...
├── store/
│   ├── authSlice.ts         (new)
│   └── ...
├── services/
│   ├── api.ts               (new)
│   ├── sync.ts              (new)
│   └── ...
└── navigation/
    └── AuthNavigator.tsx    (new)
```

---

## Completion Criteria

### Functional
- [ ] User can register with email/password
- [ ] User can login and receive tokens
- [ ] Tokens refresh automatically
- [ ] User can create/edit/delete custom recipes
- [ ] User can update settings
- [ ] Data syncs between devices
- [ ] App works offline, syncs when online
- [ ] API is documented with Swagger

### Technical
- [ ] All endpoints have input validation
- [ ] Passwords hashed with bcrypt
- [ ] JWTs expire appropriately (15min access, 7d refresh)
- [ ] Refresh tokens stored securely in DB
- [ ] No SQL injection vulnerabilities
- [ ] CORS configured properly
- [ ] Rate limiting in place (bonus)

### Deployment
- [ ] Backend deployed to Railway/Render
- [ ] PostgreSQL provisioned
- [ ] Environment variables configured
- [ ] HTTPS enabled
- [ ] Health check endpoint working

---

## Security Checklist

- [ ] Passwords hashed (bcrypt, cost factor 12+)
- [ ] JWTs signed with strong secret
- [ ] Refresh tokens rotated on use
- [ ] SQL injection prevented (Prisma handles this)
- [ ] Input validation on all endpoints
- [ ] CORS restricted to app domains
- [ ] Helmet middleware enabled
- [ ] No sensitive data in logs
- [ ] Rate limiting on auth endpoints
