import { useEffect } from 'react'
import { applyTheme, getStoredTheme } from './lib/theme.js'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import AdminLogin from './admin/AdminLogin.jsx'
import RequireAdmin from './admin/RequireAdmin.jsx'
import AdminShell from './admin/AdminShell.jsx'
import AdminDashboard from './admin/AdminDashboard.jsx'
import AdminProjects from './admin/AdminProjects.jsx'
import AdminMessages from './admin/AdminMessages.jsx'

export default function App() {
  useEffect(() => {
    applyTheme(getStoredTheme())
  }, [])

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Home />
          }
        />

        <Route path="/admin/login" element={<AdminLogin />} />

        <Route
          path="/admin"
          element={
            <RequireAdmin>
              <AdminShell />
            </RequireAdmin>
          }
        >
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="projects" element={<AdminProjects />} />
          <Route path="messages" element={<AdminMessages />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
