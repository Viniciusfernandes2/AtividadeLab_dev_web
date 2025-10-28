import { createContext, useContext, useState, ReactNode } from 'react'

interface AuthContextType {
  user: string | null
  login: (email: string, password: string) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<string | null>(() => {
    const stored = localStorage.getItem('user')
    return stored ? stored : null
  })

  const login = (email: string, password: string) => {
    // Simulação simples: aceita qualquer credencial
    setUser(email)
    localStorage.setItem('user', email)
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth deve ser usado dentro de AuthProvider')
  return context
}
