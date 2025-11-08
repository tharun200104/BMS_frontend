import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { useEffect, useState } from "react"
import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import CreateUser from "./pages/CreateUser"
import Users from "./pages/Users"
import EditUser from "./pages/EditUser"

export default function App() {
  const [theme, setTheme] = useState("dark")

  useEffect(() => {
    const root = document.documentElement
    root.classList.remove("theme-dark", "theme-light")
    root.classList.add(theme === "dark" ? "theme-dark" : "theme-light")
  }, [theme])

  const ProtectedRoute = ({ children }) => {
    const logged = localStorage.getItem("bms_user")
    return logged ? children : <Navigate to="/" replace />
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard theme={theme} setTheme={setTheme} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/create-user"
          element={
            <ProtectedRoute>
              <CreateUser theme={theme} setTheme={setTheme} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/view-users"
          element={
            <ProtectedRoute>
              <Users theme={theme} setTheme={setTheme} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit-user/:userId"
          element={
            <ProtectedRoute>
              <EditUser theme={theme} setTheme={setTheme} />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
