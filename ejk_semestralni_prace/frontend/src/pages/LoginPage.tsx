import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState<string | null>(null)
    const { login } = useAuth()
    const navigate = useNavigate()

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setError(null)
        try {
            const res = await fetch('/security/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            })
            if (!res.ok) {
                const data = await res.json().catch(() => ({}))
                throw new Error(data.message || 'Login failed')
            }
            const { accessToken } = (await res.json()) as { accessToken: string; refreshToken?: string }
            login(accessToken)
            navigate('/', { replace: true })
        } catch (err: any) {
            setError(err.message)
        }
    }

    return (
        <div style={{
            backgroundColor: '#121212',
            color: '#fff',
            position: 'fixed',
            inset: 0,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            fontFamily: 'Segoe UI, sans-serif'
        }}>
            <div style={{
                backgroundColor: '#1e1e1e',
                padding: '40px',
                borderRadius: '12px',
                boxShadow: '0 4px 30px rgba(0,0,0,0.3)',
                width: '100%',
                maxWidth: '400px'
            }}>
                <h2 style={{ marginBottom: '20px', textAlign: 'center' }}>Login</h2>
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '15px' }}>
                        <label htmlFor="email" style={{ display: 'block', marginBottom: '5px' }}>Email</label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                            style={{
                                width: '100%',
                                padding: '10px',
                                borderRadius: '6px',
                                border: '1px solid #444',
                                backgroundColor: '#2a2a2a',
                                color: '#fff'
                            }}
                        />
                    </div>
                    <div style={{ marginBottom: '15px' }}>
                        <label htmlFor="password" style={{ display: 'block', marginBottom: '5px' }}>Password</label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            required
                            style={{
                                width: '100%',
                                padding: '10px',
                                borderRadius: '6px',
                                border: '1px solid #444',
                                backgroundColor: '#2a2a2a',
                                color: '#fff'
                            }}
                        />
                    </div>
                    {error && <p style={{ color: 'red', marginBottom: '10px' }}>{error}</p>}
                    <button type="submit" style={{
                        width: '100%',
                        padding: '10px',
                        backgroundColor: '#4f46e5',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        transition: 'background 0.3s ease'
                    }}>
                        Sign In
                    </button>
                </form>
                <p style={{ marginTop: '15px', fontSize: '14px', textAlign: 'center' }}>
                    Aboba? <Link to="/register" style={{ color: '#818cf8', textDecoration: 'none' }}>Register</Link>
                </p>
            </div>
        </div>
    )
}
