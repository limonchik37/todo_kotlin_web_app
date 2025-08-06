import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function NewTaskPage() {
    const { id: topicId } = useParams<{ id: string }>()
    const { token } = useAuth()
    const navigate = useNavigate()

    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
    const [dueDate, setDueDate] = useState('')
    const [photoUrl, setPhotoUrl] = useState('')
    const [error, setError] = useState<string | null>(null)
    const [saving, setSaving] = useState(false)
    const [showImage, setShowImage] = useState(false)

    if (!topicId) {
        return <p style={{ color: 'tomato', padding: 20 }}>Topic ID is missing</p>
    }

    const isNameTooLong = name.trim().length > 60
    const isDescriptionTooLong = description.trim().length > 300

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        if (!name.trim()) {
            setError('Name is required')
            return
        }
        if (isNameTooLong || isDescriptionTooLong) {
            setError('Name or description too long')
            return
        }
        setError(null)
        setSaving(true)
        try {
            const res = await fetch(`/api/topics/${topicId}/tasks`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    name: name.trim(),
                    description: description.trim() || null,
                    dueDate: dueDate ? new Date(dueDate).toISOString() : null,
                    photoUrl: photoUrl.trim() || null,
                    status: 'TODO'
                })
            })
            if (!res.ok) {
                const text = await res.text()
                throw new Error(text || res.statusText)
            }
            navigate(`/topics/${topicId}`)
        } catch (err: any) {
            setError(err.message)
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

            <h2 style={{ marginTop: 0, fontSize: '1.8em' }}>Add New Task</h2>

            <form onSubmit={handleSubmit} style={{ maxWidth: 600 }}>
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
                    Description
                    <textarea
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        disabled={saving}
                        rows={4}
                        style={{
                            width: '100%',
                            padding: 10,
                            marginTop: 6,
                            borderRadius: 8,
                            border: '1px solid #444',
                            background: '#1e1e1e',
                            color: '#fff',
                            fontSize: '1em',
                            resize: 'vertical'
                        }}
                    />
                    {isDescriptionTooLong && <small style={{ color: 'tomato' }}>Max 300 characters</small>}
                </label>

                <label style={{ display: 'block', marginBottom: 16 }}>
                    Due Date
                    <input
                        type="date"
                        value={dueDate}
                        onChange={e => setDueDate(e.target.value)}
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
                    {saving ? 'Creating…' : 'Add Task'}
                </button>
            </form>
        </div>
    )
}