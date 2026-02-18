import * as React from 'react'
import type { User } from '@/types'

type AuthState = {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
}

type AuthContextValue = AuthState & {
  login: (email: string, password: string) => Promise<void>
  signup: (email: string, password: string, name: string) => Promise<void>
  logout: () => void
}

const AuthContext = React.createContext<AuthContextValue | null>(null)

const MOCK_USER: User = {
  id: '1',
  email: 'user@example.com',
  name: 'Demo User',
  role: 'project_manager',
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
  })

  React.useEffect(() => {
    const token = localStorage.getItem('access_token')
    if (token) {
      setState({ user: MOCK_USER, isAuthenticated: true, isLoading: false })
    } else {
      setState((s) => ({ ...s, isLoading: false }))
    }
  }, [])

  const login = React.useCallback(async (email: string, _password: string) => {
    setState((s) => ({ ...s, isLoading: true }))
    try {
      localStorage.setItem('access_token', 'mock-jwt')
      setState({ user: { ...MOCK_USER, email, name: email.split('@')[0] }, isAuthenticated: true, isLoading: false })
    } finally {
      setState((s) => ({ ...s, isLoading: false }))
    }
  }, [])

  const signup = React.useCallback(async (email: string, _password: string, name: string) => {
    setState((s) => ({ ...s, isLoading: true }))
    try {
      localStorage.setItem('access_token', 'mock-jwt')
      setState({ user: { ...MOCK_USER, email, name }, isAuthenticated: true, isLoading: false })
    } finally {
      setState((s) => ({ ...s, isLoading: false }))
    }
  }, [])

  const logout = React.useCallback(() => {
    localStorage.removeItem('access_token')
    setState({ user: null, isAuthenticated: false, isLoading: false })
  }, [])

  const value: AuthContextValue = {
    ...state,
    login,
    signup,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const ctx = React.useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
