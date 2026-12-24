import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('shopnest-user')))
  useEffect(() => {
    if (user) localStorage.setItem('shopnest-user', JSON.stringify(user))
    else localStorage.removeItem('shopnest-user')
  }, [user])

  const login = (profile) => setUser(profile)
  const logout = () => setUser(null)
  const updateProfile = (changes) => setUser((current) => ({ ...current, ...changes }))

  return <AuthContext.Provider value={{ user, login, logout, updateProfile }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
