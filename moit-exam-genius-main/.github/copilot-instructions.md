# MOIT Exam Genius - AI Coding Agent Instructions

## Project Overview
AI-powered learning platform that transforms documents, videos, and audio into interactive MCQ tests with adaptive learning algorithms. Built as a full-stack React + Node.js application with Clerk authentication.

## Architecture & Key Components

### Frontend Stack (React + TypeScript)
- **Vite** build tool with React SWC plugin
- **shadcn/ui** component library built on Radix UI
- **TailwindCSS** with CSS variables for theming
- **Clerk** for authentication with custom styling
- **React Router v6** with protected routes
- **React Query** for server state management

### Backend Stack (Node.js + Express)
- **Express.js** API server (port 5000)
- **MongoDB** with Mongoose ODM
- **Clerk webhooks** for user management
- **CORS** enabled for frontend communication

### Project Structure Patterns
```
src/
├── components/          # Feature-organized components
│   ├── ui/             # shadcn/ui base components
│   ├── auth/           # Authentication components
│   ├── analytics/      # Charts and progress tracking
│   ├── practice/       # Test session components
│   └── upload/         # File upload components
├── pages/              # Route components (Dashboard, Practice, etc.)
├── hooks/              # Custom React hooks (useAuth, useMCQGeneration)
├── types/              # TypeScript definitions by domain
├── services/           # API client services
└── utils/              # Helper functions
```

## Critical Development Patterns

### Authentication Flow
- All protected routes wrapped in `<ProtectedRoute />` component
- Redirects unauthenticated users to `/signin`
- Clerk `useAuth()` hook for auth state, `useUser()` for profile data
- Custom sign-in page with OAuth (Google/GitHub) + email/password

### UI Component Usage
- Import from `@/components/ui/*` for base components
- Use `cn()` utility (clsx + tailwind-merge) for conditional classes
- Follow shadcn/ui patterns: `<Card><CardHeader><CardTitle>` structure
- Icons from `lucide-react`

### State Management Patterns
- Local state with `useState` for UI interactions
- React Query for server state (configured in App.tsx)
- Custom hooks for complex logic (see `src/hooks/`)
- Context providers for global state (ThemeContext, AuthContext)

### Routing & Navigation
- Pages are route components in `src/pages/`
- Protected routes require authentication
- Navigation uses React Router's `useNavigate()` hook
- Sidebar navigation pattern in Dashboard with consistent styling

## Development Workflows

### Environment Setup
```bash
# Frontend (port 8080)
npm install
npm run dev

# Backend (port 5000) 
cd backend
npm install
node index.js
```

### Key Environment Variables
```env
# Frontend (.env)
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...

# Backend (backend/.env)
MONGODB_URI=mongodb://...
CLERK_WEBHOOK_SECRET=whsec_...
```

### Build & Deployment
- `npm run build` - Production build
- `npm run build:dev` - Development mode build
- Frontend deploys to static hosting (Vercel/Netlify)
- Backend deploys to Railway/Heroku with MongoDB Atlas

## Component Development Guidelines

### Creating New Pages
1. Add route in `src/App.tsx` Routes
2. Create page component in `src/pages/`
3. Import and use in route definition
4. Add to protected routes if authentication required

### Adding UI Components
- Use shadcn/ui CLI: `npx shadcn-ui@latest add component-name`
- Components auto-install to `src/components/ui/`
- Import with `@/components/ui/component-name`

### Data Fetching Pattern
```typescript
// Use React Query for server state
const { data, isLoading, error } = useQuery({
  queryKey: ['questions', documentId],
  queryFn: () => fetchQuestions(documentId)
});
```

### Authentication Guards
```typescript
// Protect components with auth checks
const { isSignedIn, isLoaded } = useAuth();
if (!isLoaded) return <LoadingSpinner />;
if (!isSignedIn) return <Navigate to="/signin" />;
```

## Integration Points

### Clerk Authentication
- Custom appearance configuration in sign-in components
- Webhook handling in backend for user lifecycle events
- OAuth providers: Google, GitHub configured

### File Upload Flow
1. Frontend uploads to cloud storage (configured in upload components)
2. Triggers AI processing pipeline
3. Generates MCQ questions
4. Stores in database via backend API

### Practice Session State
- Complex state management in `src/pages/Practice.tsx`
- Timer functionality with useEffect cleanup
- Answer tracking with array-based state
- Navigation between questions with progress indicators

## Testing & Debugging
- ESLint configuration in `eslint.config.js`
- TypeScript strict mode enabled
- Console logging for development debugging
- Error boundaries implemented in auth components

## External Dependencies
- **Clerk**: Authentication & user management
- **Lucide React**: Icon library
- **Recharts**: Data visualization
- **React Hook Form**: Form handling
- **Zod**: Schema validation
- **Date-fns**: Date manipulation

When working on this codebase, prioritize understanding the authentication flow, component composition patterns, and the Practice session state management as these are the most complex areas requiring careful attention to existing patterns.
