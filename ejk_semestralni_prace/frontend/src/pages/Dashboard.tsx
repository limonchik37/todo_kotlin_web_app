import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

interface Topic {
    id: number
    name: string
    photoUrl?: string
}

const DEFAULT_AVATAR =
    'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png'

export default function Dashboard() {
    const { token, user, logout } = useAuth()
    const [topics, setTopics] = useState<Topic[]>([])
    const [error, setError] = useState<string | null>(null)
    const navigate = useNavigate()

    useEffect(() => {
        fetch('/api/topics', { headers: { Authorization: `Bearer ${token}` } })
            .then(res => {
                if (!res.ok) throw new Error(`Ошибка ${res.status}`)
                return res.json()
            })
            .then(setTopics)
            .catch(e => setError(e.message))
    }, [token])

    async function deleteTopic(id: number) {
        try {
            const res = await fetch(`/api/topics/${id}`, {
                method: 'DELETE',
                headers: { Authorization: `Bearer ${token}` },
            })
            if (!res.ok) throw new Error(`Delete failed ${res.status}`)
            setTopics(prev => prev.filter(t => t.id !== id))
        } catch (e: any) {
            setError(e.message)
        }
    }

    return (
        <div style={{
            backgroundColor: '#121212',
            color: '#fff',
            position: 'fixed',
            inset: 0,
            overflowY: 'auto',
            fontFamily: 'Segoe UI, sans-serif',
            padding: '40px 20px',
            boxSizing: 'border-box'
        }}>
            {/* Header */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 30
            }}>
                <h1 style={{ margin: 0, fontSize: '2em' }}>Your Topics</h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <span>{user?.username ?? 'Guest'}</span>
                    <img
                        src={user?.photoUrl || DEFAULT_AVATAR}
                        alt="Avatar"
                        onClick={() => navigate('/profile')}
                        style={{
                            width: 56,
                            height: 56,
                            borderRadius: '50%',
                            cursor: 'pointer',
                            border: '2px solid #4f46e5',
                            boxShadow: '0 0 10px rgba(79, 70, 229, 0.4)',
                            transition: 'transform 0.2s ease-in-out'
                        }}
                    />
                    <button
                        onClick={logout}
                        style={{
                            padding: '10px 18px',
                            border: 'none',
                            borderRadius: 6,
                            background: '#4f46e5',
                            color: '#fff',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            fontSize: '1em',
                            boxShadow: '0 2px 6px rgba(0,0,0,0.3)'
                        }}
                    >
                        Logout
                    </button>
                </div>
            </div>

            {/* Cards */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: 20
            }}>
                {topics.map(topic => (
                    <div key={topic.id} style={{ position: 'relative' }}>
                        <button
                            onClick={() => deleteTopic(topic.id)}
                            title="Delete topic"
                            style={{
                                position: 'absolute',
                                top: 8,
                                left: 8,
                                backgroundColor: '#2e2e2e',
                                border: 'none',
                                borderRadius: '50%',
                                color: '#fff',
                                width: 26,
                                height: 26,
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                fontSize: '1rem',
                                zIndex: 1,
                                boxShadow: '0 2px 6px rgba(0,0,0,0.3)'
                            }}
                        >
                            ×
                        </button>

                        <div
                            onClick={() => navigate(`/topics/${topic.id}`)}
                            style={{
                                cursor: 'pointer',
                                borderRadius: 10,
                                overflow: 'hidden',
                                display: 'flex',
                                flexDirection: 'column',
                                height: 200,
                                background: '#1e1e1e',
                                boxShadow: '0 4px 10px rgba(0,0,0,0.4)',
                                transition: 'transform 0.2s ease-in-out'
                            }}
                            onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.02)')}
                            onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1.0)')}
                        >
                            <div
                                style={{
                                    flex: 1,
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    background: topic.photoUrl
                                        ? `url(${topic.photoUrl}) no-repeat center/cover`
                                        : '#444',
                                    color: '#fff',
                                    fontSize: '1.2em',
                                    textShadow: '0 1px 3px rgba(0,0,0,0.6)'
                                }}
                            >
                                <h3 style={{ margin: 0 }}>{topic.name}</h3>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Add topic */}
            <div style={{ marginTop: 30 }}>
                <button
                    onClick={() => navigate('/topics/new')}
                    style={{
                        width: '100%',
                        padding: 20,
                        fontSize: '1.1em',
                        border: '2px dashed #666',
                        borderRadius: 8,
                        background: '#1e1e1e',
                        color: '#ccc',
                        cursor: 'pointer',
                        transition: 'border-color 0.3s ease'
                    }}
                    onMouseEnter={e => (e.currentTarget.style.borderColor = '#4f46e5')}
                    onMouseLeave={e => (e.currentTarget.style.borderColor = '#666')}
                >
                    + Add Topic
                </button>
            </div>

            {error && <p style={{ color: 'red', marginTop: 20 }}>{error}</p>}
        </div>
    )
}