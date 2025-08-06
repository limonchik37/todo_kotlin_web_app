import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

interface Task {
    id: number
    name: string
    description?: string
    dueDate?: string
    photoUrl?: string
    status: 'TODO' | 'IN_PROCESS' | 'DONE'
}

const DEFAULT_PLACEHOLDER = '#444'

export default function TopicDetailPage() {
    const { id: topicId } = useParams<{ id: string }>()
    const { token } = useAuth()
    const navigate = useNavigate()

    const [tasks, setTasks] = useState<Task[]>([])
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        if (!topicId) return
        fetch(`/api/topics/${topicId}/tasks`, {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(res => {
                if (!res.ok) throw new Error(res.statusText)
                return res.json()
            })
            .then(setTasks)
            .catch(e => setError(e.message))
    }, [topicId, token])

    async function deleteTask(tid: number) {
        try {
            const res = await fetch(`/api/topics/${topicId}/tasks/${tid}`, {
                method: 'DELETE',
                headers: { Authorization: `Bearer ${token}` }
            })
            if (!res.ok) throw new Error(res.statusText)
            setTasks(prev => prev.filter(t => t.id !== tid))
        } catch (e: any) {
            setError(e.message)
        }
    }

    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: '#121212',
            color: '#fff',
            padding: '40px 20px',
            fontFamily: 'Segoe UI, sans-serif',
            overflowY: 'auto',
            boxSizing: 'border-box'
        }}>
            {/* Back button */}
            <button
                onClick={() => navigate(-1)}
                style={{
                    marginBottom: 20,
                    background: '#333',
                    color: '#fff',
                    border: 'none',
                    padding: '8px 16px',
                    borderRadius: 6,
                    cursor: 'pointer',
                    fontWeight: 'bold'
                }}
            >
                ← Back
            </button>

            <h2 style={{ marginTop: 0 }}>Tasks for Topic #{topicId}</h2>
            {error && <p style={{ color: 'tomato' }}>{error}</p>}

            {/* Grid of tasks */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: 20
            }}>
                {tasks.map(task => (
                    <div key={task.id} style={{ position: 'relative' }}>
                        {/* Delete cross */}
                        <button
                            onClick={() => deleteTask(task.id)}
                            title="Delete task"
                            style={{
                                position: 'absolute',
                                top: 8,
                                right: 8,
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

                        {/* Task card */}
                        <div
                            onClick={() => navigate(`/topics/${topicId}/tasks/${task.id}`)}
                            style={{
                                height: 200,
                                borderRadius: 10,
                                overflow: 'hidden',
                                background: task.photoUrl
                                    ? `url(${task.photoUrl}) center/cover no-repeat`
                                    : DEFAULT_PLACEHOLDER,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                boxShadow: '0 4px 10px rgba(0,0,0,0.4)'
                            }}
                        >
                            <span style={{
                                background: task.photoUrl ? 'rgba(0,0,0,0.5)' : 'transparent',
                                padding: '6px 12px',
                                color: '#fff',
                                fontWeight: 'bold',
                                borderRadius: 4
                            }}>
                                {task.name}
                            </span>
                        </div>

                        {/* Status and Due Date */}
                        <div style={{
                            marginTop: 8,
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontSize: '0.9em',
                            color: '#ccc'
                        }}>
                            <span>Status: {task.status.replace('_', ' ')}</span>
                            <span>Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : '—'}</span>
                        </div>
                    </div>
                ))}

                {/* New Task Card */}
                <div
                    onClick={() => navigate(`/topics/${topicId}/tasks/new`)}
                    style={{
                        height: 200,
                        borderRadius: 10,
                        border: '2px dashed #555',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#aaa',
                        cursor: 'pointer',
                        boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
                        transition: 'border-color 0.3s ease'
                    }}
                    onMouseEnter={e => (e.currentTarget.style.borderColor = '#4f46e5')}
                    onMouseLeave={e => (e.currentTarget.style.borderColor = '#555')}
                >
                    + New Task
                </div>
            </div>
        </div>
    )
}