'use client'

import { createContext, useContext, useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

const AuthContext = createContext()

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check localStorage on mount
    const token = localStorage.getItem('authToken')
    setIsLoggedIn(!!token)
    setLoading(false)
  }, [])

  const login = (email, password) => {
    // Demo creds: email 'demo@arbion.ai', pass 'demo123'
    if (email === 'demo@arbion.ai' && password === 'demo123') {
      const token = 'arbion_demo_token_' + Date.now()
      localStorage.setItem('authToken', token)
      localStorage.setItem('userEmail', email)
      localStorage.setItem('UserId', UserId)
      setIsLoggedIn(true)
      router.push('/')
      return true
    }
    return false
  }

  const logout = () => {
    localStorage.removeItem('authToken')
    localStorage.removeItem('userEmail')
    localStorage.removeItem('UserId')
    setIsLoggedIn(false)
    router.push('/login')
  }

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 to-purple-900/20">Loading...</div>
  }

  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

