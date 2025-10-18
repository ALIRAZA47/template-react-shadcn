# React + Shadcn Template 🎨

A production-ready React template with **Shadcn UI**, TypeScript, and best practices architecture.

## ✨ Features

- ⚡️ **Vite** - Lightning fast dev server
- ⚛️ **React 18** - Latest React features
- 🎨 **Shadcn UI** - Beautiful, accessible components
- 🎭 **Dark/Light Theme** - System preference support
- 📱 **Responsive** - Mobile-first design
- 🔒 **TypeScript** - Full type safety
- 🏗️ **Clean Architecture** - Scalable structure
- 🎯 **Services Layer** - Clean API integration
- 🪝 **Custom Hooks** - Reusable logic
- 🔧 **Utilities** - Helper functions
- 📦 **Zustand** - Lightweight state management

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/          # UI Components
│   ├── ui/             # Shadcn UI components
│   ├── common/         # Shared components
│   │   ├── Button/
│   │   ├── Card/
│   │   └── Avatar/
│   └── features/       # Feature-specific components
│       ├── Dashboard/
│       └── UserProfile/
│
├── layouts/            # Layout Components
│   ├── AppLayout.tsx   # Main app layout with sidebar
│   ├── Sidebar.tsx     # Navigation sidebar
│   └── Header.tsx      # Top navigation header
│
├── pages/              # Route Pages (Smart Components)
│   ├── Dashboard.tsx   # Dashboard page with data fetching
│   ├── Users.tsx       # Users management page
│   └── Settings.tsx    # Settings page
│
├── views/              # Page Views (Presentational)
│   ├── DashboardView.tsx
│   ├── UsersView.tsx
│   └── SettingsView.tsx
│
├── services/           # External Services
│   ├── api/
│   │   ├── client.ts       # Axios client setup
│   │   ├── endpoints.ts    # API endpoint constants
│   │   ├── interceptors.ts # Request/response interceptors
│   │   └── services/
│   │       ├── auth.service.ts
│   │       └── user.service.ts
│   └── storage/
│       └── localStorage.service.ts
│
├── hooks/              # Custom React Hooks
│   ├── useAuth.ts      # Authentication hook
│   ├── useTheme.ts     # Theme management hook
│   ├── useLocalStorage.ts
│   └── useMediaQuery.ts
│
├── utils/              # Utility Functions
│   ├── cn.ts           # Class name merger
│   ├── formatters.ts   # Data formatters
│   ├── validators.ts   # Validation functions
│   └── helpers.ts      # General helpers
│
├── types/              # TypeScript Types
│   ├── api.types.ts    # API response types
│   ├── user.types.ts   # User related types
│   ├── common.types.ts # Common types
│   └── index.ts        # Type exports
│
├── constants/          # App Constants
│   ├── routes.const.ts # Route constants
│   ├── api.const.ts    # API constants
│   └── app.const.ts    # App-wide constants
│
├── config/             # Configuration
│   ├── app.config.ts   # App configuration
│   └── theme.config.ts # Theme configuration
│
└── store/              # State Management (Zustand)
    ├── authStore.ts    # Authentication state
    ├── themeStore.ts   # Theme state
    └── userStore.ts    # User state
```

## 🏗️ Architecture Patterns

### 1. Layout → Page → View Pattern

**Separation of Concerns:**
- **Layout**: Structure & navigation
- **Page**: Data fetching & business logic
- **View**: Pure presentation (no logic)

```typescript
// Layout: AppLayout.tsx
export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}

// Page: Dashboard.tsx (Smart Component)
export function DashboardPage() {
  const { data, loading, error } = useDashboardData()
  const { user } = useAuthStore()
  
  if (loading) return <LoadingSpinner />
  if (error) return <ErrorMessage error={error} />
  
  return <DashboardView data={data} user={user} />
}

// View: DashboardView.tsx (Presentational)
export function DashboardView({ data, user }: DashboardViewProps) {
  return (
    <div className="space-y-6">
      <h1>Welcome, {user.name}!</h1>
      <StatsCards stats={data.stats} />
      <RecentActivity activities={data.activities} />
    </div>
  )
}
```

### 2. Services Architecture

**Clean API Layer:**

```typescript
// services/api/client.ts
import axios from 'axios'
import { API_BASE_URL } from '@/constants/api.const'

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add request interceptor for auth
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Add response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized
    }
    return Promise.reject(error)
  }
)

// services/api/services/user.service.ts
import { apiClient } from '../client'
import { API_ENDPOINTS } from '../endpoints'
import type { User, UpdateUserDto } from '@/types'

export class UserService {
  static async getUsers(): Promise<User[]> {
    return apiClient.get(API_ENDPOINTS.USERS)
  }

  static async getUserById(id: string): Promise<User> {
    return apiClient.get(`${API_ENDPOINTS.USERS}/${id}`)
  }

  static async updateUser(id: string, data: UpdateUserDto): Promise<User> {
    return apiClient.patch(`${API_ENDPOINTS.USERS}/${id}`, data)
  }
}

// Usage in component
const users = await UserService.getUsers()
```

### 3. Atomic Design Components

**Component Hierarchy:**

```typescript
// Atom: components/common/Button/Button.tsx
export function Button({ children, ...props }: ButtonProps) {
  return <button className="btn" {...props}>{children}</button>
}

// Molecule: components/common/FormInput/FormInput.tsx
export function FormInput({ label, error, ...props }: FormInputProps) {
  return (
    <div>
      <Label>{label}</Label>
      <Input {...props} />
      {error && <ErrorText>{error}</ErrorText>}
    </div>
  )
}

// Organism: components/features/UserCard/UserCard.tsx
export function UserCard({ user }: UserCardProps) {
  return (
    <Card>
      <Avatar src={user.avatar} />
      <CardTitle>{user.name}</CardTitle>
      <CardDescription>{user.email}</CardDescription>
      <Button onClick={() => viewProfile(user.id)}>View Profile</Button>
    </Card>
  )
}
```

### 4. Custom Hooks

**Reusable Logic:**

```typescript
// hooks/useAuth.ts
export function useAuth() {
  const { user, setUser, clearUser } = useAuthStore()

  const login = async (credentials: LoginDto) => {
    const data = await AuthService.login(credentials)
    setUser(data.user)
    localStorage.setItem('token', data.token)
  }

  const logout = () => {
    clearUser()
    localStorage.removeItem('token')
  }

  return { user, login, logout, isAuthenticated: !!user }
}

// hooks/useLocalStorage.ts
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch {
      return initialValue
    }
  })

  const setValue = (value: T | ((val: T) => T)) => {
    const valueToStore = value instanceof Function ? value(storedValue) : value
    setStoredValue(valueToStore)
    window.localStorage.setItem(key, JSON.stringify(valueToStore))
  }

  return [storedValue, setValue] as const
}
```

### 5. State Management (Zustand)

**Lightweight & Type-Safe:**

```typescript
// store/authStore.ts
import { create } from 'zustand'
import type { User } from '@/types'

interface AuthStore {
  user: User | null
  setUser: (user: User) => void
  clearUser: () => void
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  clearUser: () => set({ user: null }),
}))

// Usage
const { user, setUser } = useAuthStore()
```

### 6. Constants & Enums

**Type-Safe Constants:**

```typescript
// constants/routes.const.ts
export const ROUTES = {
  HOME: '/',
  DASHBOARD: '/dashboard',
  USERS: '/users',
  SETTINGS: '/settings',
  LOGIN: '/login',
} as const

export type RouteKey = keyof typeof ROUTES
export type RouteValue = typeof ROUTES[RouteKey]

// constants/api.const.ts
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
  },
  USERS: '/users',
  DASHBOARD: '/dashboard',
} as const

// types/common.types.ts
export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER',
  GUEST = 'GUEST',
}

export enum ThemeMode {
  LIGHT = 'light',
  DARK = 'dark',
  SYSTEM = 'system',
}
```

### 7. Utilities

**Helper Functions:**

```typescript
// utils/cn.ts (Class Name Merger)
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// utils/formatters.ts
export const formatDate = (date: Date | string): string => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(date))
}

export const formatCurrency = (amount: number, currency = 'USD'): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount)
}

// utils/validators.ts
export const isEmail = (email: string): boolean => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export const isStrongPassword = (password: string): boolean => {
  return password.length >= 8 && /[A-Z]/.test(password) && /[0-9]/.test(password)
}
```

## 🎨 Theme System

```typescript
// store/themeStore.ts
import { create } from 'zustand'
import { ThemeMode } from '@/types'

interface ThemeStore {
  theme: ThemeMode
  setTheme: (theme: ThemeMode) => void
}

export const useThemeStore = create<ThemeStore>((set) => ({
  theme: ThemeMode.SYSTEM,
  setTheme: (theme) => {
    set({ theme })
    document.documentElement.classList.toggle('dark', theme === ThemeMode.DARK)
  },
}))

// components/ThemeProvider.tsx
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { theme, setTheme } = useThemeStore()

  useEffect(() => {
    const isDark = theme === ThemeMode.DARK || 
      (theme === ThemeMode.SYSTEM && window.matchMedia('(prefers-color-scheme: dark)').matches)
    document.documentElement.classList.toggle('dark', isDark)
  }, [theme])

  return <>{children}</>
}
```

## 📝 TypeScript Best Practices

```typescript
// types/api.types.ts
export interface ApiResponse<T> {
  data: T
  message: string
  status: number
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// types/user.types.ts
export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
  createdAt: string
  updatedAt: string
}

export interface CreateUserDto {
  email: string
  name: string
  password: string
}

export type UpdateUserDto = Partial<Omit<User, 'id' | 'createdAt' | 'updatedAt'>>
```

## 🛠️ Development

### Environment Variables

Create `.env` file:

```env
VITE_API_URL=http://localhost:3000/api
VITE_APP_NAME=React Shadcn Template
```

### Code Quality

```bash
# Run linter
npm run lint

# Format code
npm run format

# Type check
npm run type-check
```

## 📦 Build

```bash
# Build for production
npm run build

# Output: dist/
```

## 🎯 Best Practices

✅ **Component Structure**: Atomic design principles
✅ **Type Safety**: Full TypeScript coverage
✅ **Error Handling**: Global error boundaries
✅ **Loading States**: Skeleton loaders
✅ **Code Splitting**: Lazy loading for routes
✅ **Performance**: React.memo for expensive components
✅ **Accessibility**: ARIA labels and keyboard navigation
✅ **SEO**: Meta tags and semantic HTML

## 📚 Learn More

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vite.dev)
- [Shadcn UI](https://ui.shadcn.com)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript](https://www.typescriptlang.org)

## 📄 License

MIT

---

**Happy Coding!** 🚀

