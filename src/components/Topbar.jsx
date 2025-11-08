import { useMemo, useState } from "react"
import useSession from "../hooks/useSession"
import ProfileMenu from "./ProfileMenu"

function greetingForNow() {
  const h = new Date().getHours()
  if (h >= 5 && h < 12) return "Good Morning"
  if (h >= 12 && h < 16) return "Good Afternoon"
  if (h >= 16 && h < 21) return "Good Evening"
  return "Good Night"
}

export default function Topbar({ appTitle = "BMS", pageTitle = "Dashboard", showGreeting = false }) {
  const session = useSession()
  const [open, setOpen] = useState(false)

  const greet = useMemo(() => greetingForNow(), [])
  const name = session?.name || "Employee"
  const role = session?.role || "ADMIN"
  const employeeId = session?.employeeId || "---"

  return (
    <div className="topbar" style={{ position: "sticky", top: 0, zIndex: 6 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
        <div style={{ fontWeight: 800, letterSpacing: ".6px" }}>{appTitle}</div>
        {showGreeting ? (
          <div>
            <div style={{ fontWeight: 600 }}>{greet}, {name} 👋</div>
            <div className="helper">Here’s what’s happening today.</div>
          </div>
        ) : (
          <div style={{ fontWeight: 600 }}>{pageTitle}</div>
        )}
      </div>

      {/* Profile bubble */}
      <div style={{ position: "relative" }}>
        <button
          className="btn btn-ghost"
          onClick={() => setOpen((v) => !v)}
          aria-label="Open profile menu"
        >
          👤
        </button>
        <ProfileMenu
          open={open}
          onClose={() => setOpen(false)}
          profile={{ name, role, employeeId }}
        />
      </div>
    </div>
  )
}
