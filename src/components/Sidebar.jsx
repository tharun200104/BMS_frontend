import { useState, useEffect } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { LayoutDashboard, UserPlus, Users, BadgeCheck, LogOut, Sun, Moon, Menu } from "lucide-react"

export default function Sidebar({ theme, setTheme }) {
  const [open, setOpen] = useState(false)
  const nav = useNavigate()
  const loc = useLocation()

  useEffect(() => {
    const root = document.body
    if (open) root.classList.add("sidebar-open")
    else root.classList.remove("sidebar-open")
    return () => root.classList.remove("sidebar-open")
  }, [open])

  const menu = [
    { label: "Dashboard", path: "/dashboard", icon: <LayoutDashboard size={20} /> },
    { label: "Create User", path: "/create-user", icon: <UserPlus size={20} /> },
    { label: "View Users", path: "/view-users", icon: <Users size={20} /> },
    { label: "Employees", path: "/employees", icon: <BadgeCheck size={20} /> },
    { label: "Logout", path: "/", icon: <LogOut size={20} /> },
  ]

  const handleClick = (item) => {
    if (item.label === "Logout") {
      localStorage.removeItem("bms_user")
      nav("/")
    } else {
      nav(item.path)
    }
  }

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark")

  return (
    <>
      {!open && (
        <button className="hamburger-btn" onClick={() => setOpen(true)} aria-label="Open menu">
          <Menu size={22} color={theme === "dark" ? "#FFFFFF" : "#111"} />
        </button>
      )}

      <aside className={`sidebar ${open ? "shown" : "hidden"}`}>
        <div className="sidebar-header">
          <h2>BMS</h2>
          <button className="close-btn" onClick={() => setOpen(false)} aria-label="Close menu">×</button>
        </div>

        <div className="sidebar-menu">

          {/* Menu Buttons */}
          {menu.map((item, idx) => (
            <button
              key={idx}
              className={`sidebar-item ${loc.pathname === item.path ? "active" : ""} ${item.label === "Logout" ? "logout-item" : ""}`}
              onClick={() => handleClick(item)}
            >
              <span
                className="icon"
                style={{ color: theme === "light" ? "#111" : "var(--ink)" }}
              >
                {item.icon}
              </span>
              <span>{item.label}</span>
            </button>
          ))}

          {/* Theme Toggle */}
          <div className="theme-toggle">
            <span className="theme-label">{theme === "dark" ? "Dark" : "Light"} Mode</span>
            <button className={`switch ${theme === "dark" ? "on" : ""}`} onClick={toggleTheme} aria-label="Toggle theme">
              <span className="knob">
                {theme === "dark" ? <Moon size={14} /> : <Sun size={14} />}
              </span>
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
