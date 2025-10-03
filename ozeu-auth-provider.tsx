"use client"

import type React from "react"

import { createContext, useContext } from "react"

interface AuthContextType {
  token: string | null
  setToken: (token: string) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const setToken = (newToken: string) => {
    // トークン設定機能は残すが、認証チェックはしない
  }

  const logout = () => {
    localStorage.removeItem("groups")
  }

  return <AuthContext.Provider value={{ token: null, setToken, logout }}>{children}</AuthContext.Provider>
}
