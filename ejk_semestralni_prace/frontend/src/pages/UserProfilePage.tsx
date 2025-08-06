import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

interface UserDTO {
    id: number
    username: string
    email: string
    photoUrl?: string
}

const DEFAULT_AVATAR = 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png'

export default function UserProfilePage() {
    const { token, user: authUser, login } = useAuth()
    const [form, setForm] = useState<UserDTO | null>(null)
    const [error, setError] = useState<string | null>(null)
    const [saving, setSaving] = useState(false)
    const navigate = useNavigate()

    useEffect(() => {
        if (!authUser?.id) return
        fetch(`/api/users/${authUser.id}`, {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(r => {
                if (!r.ok) throw new Error(r.statusText)
                return r.json()
            })
            .then(u => setForm(u))
            .catch(e => setError(e.message))
    }, [authUser, token])

    const handleChange = (f: keyof UserDTO) => (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!form) return
        setForm({ ...form, [f]: e.target.value })
    }

    async function handleSave() {
        if (!form) return
        setSaving(true)
        setError(null)
        try {
            const res = await fetch(`/api/users/${form.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(form)
            })
            if (!res.ok) throw new Error(res.statusText)
            await login(token!)
            navigate(-1)
        } catch (e: any) {
            setError(e.message)
        } finally {
            setSaving(false)
        }
    }

    if (error) return <p style={{ color: 'tomato', padding: 20 }}>{error}</p>
    if (!form) return <p style={{ color: '#fff', padding: 20 }}>Loading...</p>

    return (
        <div
            style={{
                position: 'fixed',
                inset: 0,
                backgroundColor: '#121212',
                color: '#fff',
                fontFamily: 'Segoe UI, sans-serif',
                overflowY: 'auto',
                overflowX: 'hidden',
                padding: '40px 20px',
                boxSizing: 'border-box',
                maxWidth: '100vw'
            }}
        >
            <button
                onClick={() => navigate(-1)}
                style={{
                    marginBottom: 20,
                    background: '#333',
                    color: '#fff',
                    border: 'none',
                    padding: '10px 18px',
                    borderRadius: 6,
                    cursor: 'pointer',
                    fontWeight: 'bold'
                }}
            >
                ← Back
            </button>

            <h2 style={{ fontSize: '1.8em', marginBottom: 20 }}>My Profile</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 600 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                    <img
                        src={form.photoUrl || DEFAULT_AVATAR}
                        alt="Avatar"
                        style={{ width: 100, height: 100, borderRadius: '50%', objectFit: 'cover' }}
                    />
                </div>

                <label style={{ display: 'block' }}>
                    Username
                    <input
                        value={form.username}
                        onChange={handleChange('username')}
                        style={{
                            width: '100%',
                            padding: 10,
                            marginTop: 6,
                            borderRadius: 8,
                            border: '1px solid #444',
                            background: '#1e1e1e',
                            color: '#fff',
                            fontSize: '1em'
                        }}
                    />
                </label>

                <label style={{ display: 'block' }}>
                    Email
                    <input
                        value={form.email}
                        onChange={handleChange('email')}
                        style={{
                            width: '100%',
                            padding: 10,
                            marginTop: 6,
                            borderRadius: 8,
                            border: '1px solid #444',
                            background: '#1e1e1e',
                            color: '#fff',
                            fontSize: '1em'
                        }}
                    />
                </label>

                <label style={{ display: 'block' }}>
                    Photo URL
                    <input
                        value={form.photoUrl || ''}
                        onChange={handleChange('photoUrl')}
                        style={{
                            width: '100%',
                            padding: 10,
                            marginTop: 6,
                            borderRadius: 8,
                            border: '1px solid #444',
                            background: '#1e1e1e',
                            color: '#fff',
                            fontSize: '1em'
                        }}
                    />
                </label>
            </div>

            <button
                onClick={handleSave}
                disabled={saving}
                style={{
                    marginTop: 30,
                    padding: '12px 20px',
                    background: saving ? '#666' : '#4f46e5',
                    border: 'none',
                    borderRadius: 8,
                    color: '#fff',
                    fontSize: '1em',
                    fontWeight: 'bold',
                    cursor: saving ? 'not-allowed' : 'pointer',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.3)'
                }}
            >
                {saving ? 'Saving…' : 'Save Changes'}
            </button>
        </div>
    )
}