import { useEffect } from "react"
import { clearSession } from "../utils/auth"
import { useNavigate } from "react-router-dom"

export default function ProfileMenu({ open, onClose, profile }) {
  const nav = useNavigate()

  useEffect(() => {
    const onDoc = (e) => {
      const menu = document.getElementById("bms-profile-menu")
      const btns = document.querySelectorAll('[aria-label="Open profile menu"]')
      const clickedButton = Array.from(btns).some(b => b.contains(e.target))
      if (menu && !menu.contains(e.target) && !clickedButton) onClose?.()
    }
    if (open) document.addEventListener("mousedown", onDoc)
    return () => document.removeEventListener("mousedown", onDoc)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      id="bms-profile-menu"
      className="card"
      style={{
        position: "absolute",
        right: 0,
        top: 44,
        width: 260,
        padding: 12,
        background: "linear-gradient(180deg, rgba(26,34,48,0.92), rgba(20,26,34,0.92))",
        border: "1px solid rgba(122,208,255,0.2)",
        borderRadius: 16,
        boxShadow: "0 30px 80px rgba(0,0,0,.55)",
        backdropFilter: "saturate(180%) blur(12px)",
      }}
    >
      <div style={{ marginBottom: 10 }}>
        <div style={{ fontWeight: 700 }}>{profile.name}</div>
        <div className="helper">Role: {profile.role} • ID: {profile.employeeId}</div>
      </div>
      <div style={{ display: "grid", gap: 8 }}>
        <button className="btn" onClick={() => { onClose?.(); nav("/dashboard") }}>View Profile</button>
        <button className="btn" onClick={() => { onClose?.(); nav("/dashboard") }}>Settings</button>
        <button
          className="btn btn-danger"
          onClick={() => {
            clearSession()
            onClose?.()
            nav("/login")
          }}
        >
          Logout
        </button>
      </div>
    </div>
  )
}
