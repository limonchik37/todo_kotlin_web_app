import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'COMPLETED' | 'EXPIRED';

interface Task {
    id: number;
    name: string;
    description?: string;
    dueDate?: string;
    photoUrl?: string;
    status: TaskStatus;
}

export default function TaskDetailPage() {
    const { topicId, taskId } = useParams<{ topicId: string; taskId: string }>();
    const { token } = useAuth();
    const navigate = useNavigate();

    const [task, setTask] = useState<Task | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!topicId || !taskId) return;
        fetch(`/api/topics/${topicId}/tasks/${taskId}`, {
            headers: { Authorization: `Bearer ${token}` },
        })
            .then(res => {
                if (!res.ok) throw new Error(`Ошибка ${res.status}`);
                return res.json() as Promise<Task>;
            })
            .then(t => setTask(t))
            .catch(e => setError(e.message))
            .finally(() => setLoading(false));
    }, [topicId, taskId, token]);

    if (loading) return <p style={{ color: '#fff', padding: 20 }}>Loading…</p>;
    if (error) return <p style={{ color: 'tomato', padding: 20 }}>{error}</p>;
    if (!task) return <p style={{ color: 'tomato', padding: 20 }}>Task not found</p>;

    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: '#121212',
            color: '#fff',
            fontFamily: 'Segoe UI, sans-serif',
            overflowY: 'auto',
            padding: '40px 20px',
            boxSizing: 'border-box'
        }}>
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

            <h1 style={{ fontSize: '1.8em', marginBottom: 20 }}>{task.name}</h1>

            {task.photoUrl && (
                <img
                    src={task.photoUrl}
                    alt={task.name}
                    style={{
                        width: '100%',
                        maxWidth: 700,
                        height: 350,
                        objectFit: 'cover',
                        borderRadius: 12,
                        border: '1px solid #333',
                        marginBottom: 20
                    }}
                    onError={e => {
                        (e.target as HTMLImageElement).style.display = 'none';
                    }}
                />
            )}

            <p style={{ marginBottom: 12 }}><strong>Description:</strong> {task.description || '—'}</p>
            <p style={{ marginBottom: 12 }}><strong>Due Date:</strong> {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : '—'}</p>

            <p style={{ marginBottom: 12 }}>
                <strong>Status:</strong>{' '}
                <select
                    value={task.status}
                    onChange={async e => {
                        const newStatus = e.target.value as TaskStatus;
                        try {
                            const res = await fetch(`/api/topics/${topicId}/tasks/${task.id}`, {
                                method: 'PUT',
                                headers: {
                                    'Content-Type': 'application/json',
                                    Authorization: `Bearer ${token}`,
                                },
                                body: JSON.stringify({ ...task, status: newStatus }),
                            });
                            if (!res.ok) throw new Error(`Ошибка ${res.status}`);
                            const updated = await res.json() as Task;
                            setTask(updated);
                        } catch (err: any) {
                            setError(err.message);
                        }
                    }}
                    style={{
                        background: '#1e1e1e',
                        color: '#fff',
                        border: '1px solid #444',
                        borderRadius: 6,
                        padding: '6px 12px',
                        fontSize: '1em',
                        marginLeft: 8
                    }}
                >
                    <option value="TODO">✉️ TODO</option>
                    <option value="IN_PROGRESS">⏳ In Progress</option>
                    <option value="COMPLETED">✅ Completed</option>
                    <option value="EXPIRED">❌ Expired</option>
                </select>
            </p>
        </div>
    );
}