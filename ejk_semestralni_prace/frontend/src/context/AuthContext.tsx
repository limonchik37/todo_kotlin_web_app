import React, { createContext, useContext, useState, useEffect } from 'react'
import type { ReactNode } from 'react'

export interface UserInfo {
    id: number
    username: string
    email?: string
    photoUrl?: string
}

export interface AuthContextType {
    token: string | null
    user: UserInfo | null
    login: (token: string) => Promise<void>
    logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
    const [token, setToken] = useState<string | null>(null)
    const [user, setUser] = useState<UserInfo | null>(null)

    useEffect(() => {
        const tok = localStorage.getItem('token')
        if (tok) {
            setToken(tok)
            fetchProfile(tok)
        }
    }, [])

    async function fetchProfile(tok: string) {
        try {
            const res = await fetch('/api/users/me', {
                headers: { Authorization: `Bearer ${tok}` }
            })
            if (!res.ok) throw new Error(`Fetch profile failed: ${res.status}`)
            const me = (await res.json()) as UserInfo
            setUser(me)
        } catch {
            setUser(null)
        }
    }

    async function login(newToken: string) {
        localStorage.setItem('token', newToken)
        setToken(newToken)
        await fetchProfile(newToken)
    }

    function logout() {
        localStorage.removeItem('token')
        setToken(null)
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{ token, user, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth(): AuthContextType {
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error('useAuth must be used within AuthProvider')
    return ctx
}