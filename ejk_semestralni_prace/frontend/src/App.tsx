import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'

import ProtectedRoute from './components/ProtectedRoute'
import { useAuth } from './context/AuthContext'

import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import Dashboard from './pages/Dashboard'
import UserProfilePage from './pages/UserProfilePage'
import NewTopicPage from './pages/NewTopicPage'
import TopicDetailPage from './pages/TopicDetailPage'
import NewTaskPage from './pages/NewTaskPage'      // ← вот он!
import TaskDetailPage from './pages/TaskDetailPage'

export default function App() {
  const { token } = useAuth()

  return (
    <Routes>
      {/* публичные */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* всё остальное — защищённый роут */}
      <Route path="/*" element={
        <ProtectedRoute>
          <Routes>
            <Route index element={<Dashboard />} />
            <Route path="profile" element={<UserProfilePage />} />
            <Route path="topics/new" element={<NewTopicPage />} />
            <Route path="topics/:id" element={<TopicDetailPage />} />

            {/* ** Добавляем форму создания задачи ** */}
            <Route
              path="topics/:id/tasks/new"
              element={<NewTaskPage />}
            />

            {/* просмотр конкретной задачи */}
            <Route path="topics/:topicId/tasks/:taskId" element={<TaskDetailPage />} />

            {/* все остальные — редирект на дашборд */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ProtectedRoute>
      } />
    </Routes>
  )
}