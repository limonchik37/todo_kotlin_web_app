import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function NewTopicPage() {
    const { token } = useAuth()
    const [name, setName] = useState('')
    const [photoUrl, setPhotoUrl] = useState('')
    const [error, setError] = useState<string | null>(null)
    const [saving, setSaving] = useState(false)
    const [showImage, setShowImage] = useState(false)
    const navigate = useNavigate()

    const isNameTooLong = name.trim().length > 60

    async function handleCreate(e: React.FormEvent) {
        e.preventDefault()
        if (!name.trim()) {
            setError('Topic name cannot be blank')
            return
        }
        if (isNameTooLong) {
            setError('Name is too long (max 60 characters)')
            return
        }
        setError(null)
        setSaving(true)
        try {
            const res = await fetch('/api/topics', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ name, photoUrl, taskIds: [] }),
            })
            if (!res.ok) throw new Error(`Error ${res.status}`)
            navigate('/', { replace: true })
        } catch (e: any) {
            setError(e.message)
        } finally {
            setSaving(false)
        }
    }

    return (
        <div
            style={{
                position: 'fixed',
                inset: 0,
                backgroundColor: '#121212',
                color: '#fff',
                fontFamily: 'Segoe UI, sans-serif',
                overflowY: 'auto',
                padding: '40px 20px',
                boxSizing: 'border-box'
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

            <h2 style={{ marginTop: 0, fontSize: '1.8em' }}>Create Topic</h2>

            <form onSubmit={handleCreate} style={{ maxWidth: 600 }}>
                <label style={{ display: 'block', marginBottom: 16 }}>
                    Name<span style={{ color: 'tomato' }}> *</span>
                    <input
                        type="text"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        disabled={saving}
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
                    {isNameTooLong && <small style={{ color: 'tomato' }}>Max 60 characters</small>}
                </label>

                <label style={{ display: 'block', marginBottom: 16 }}>
                    Photo URL
                    <input
                        type="text"
                        value={photoUrl}
                        onChange={e => setPhotoUrl(e.target.value)}
                        onBlur={() => setShowImage(true)}
                        disabled={saving}
                        placeholder="https://..."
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

                {photoUrl && showImage && (
                    <div style={{ marginBottom: 20 }}>
                        <img
                            src={photoUrl}
                            alt="Preview"
                            style={{ maxWidth: '100%', borderRadius: 8, border: '1px solid #333' }}
                            onError={e => {
                                (e.target as HTMLImageElement).style.display = 'none'
                            }}
                        />
                    </div>
                )}

                {error && <p style={{ color: 'tomato', marginBottom: 16 }}>{error}</p>}

                <button
                    type="submit"
                    disabled={saving}
                    style={{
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
                    {saving ? 'Creating…' : 'Create Topic'}
                </button>
            </form>
        </div>
    )
}