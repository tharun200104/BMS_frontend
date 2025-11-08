import { useEffect, useMemo, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import DashboardLayout from "../layout/DashboardLayout"
import "../styles/editUser.css"
// import axios from "axios"   // <-- uncomment when backend ready

export default function EditUser({ theme, setTheme }) {
  const { userId } = useParams()
  const nav = useNavigate()

  const [loading, setLoading] = useState(true)
  const [msg, setMsg] = useState({ type: "", text: "" })
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [showPass, setShowPass] = useState(false)

  // Form fields
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [ssn, setSSN] = useState("")
  const [accountNo, setAccountNo] = useState("")

  // Logged-in employee (for editedBy)
  const employee = useMemo(() => {
    try { return JSON.parse(localStorage.getItem("bms_user")) || null } catch { return null }
  }, [])

  // Load user (mirror Create User UI values)
  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("bms_customers") || "[]")
    const target = users.find(u => u.userId === userId)
    if (!target) {
      setMsg({ type: "error", text: "User not found" })
      setLoading(false)
      return
    }
    setFirstName(target.firstName || "")
    setLastName(target.lastName || "")
    setEmail(target.email || "")
    setPassword(target.password || "")
    setSSN(target.ssn || "")
    setAccountNo(target.accountNo || "")
    setLoading(false)
  }, [userId])

  // Password rules (live ✓ ✖)
  const rules = {
    length: password.length >= 10,
    upper: /[A-Z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password)
  }
  const allValid = Object.values(rules).every(Boolean)

  const openConfirm = (e) => {
    e.preventDefault()
    if (!firstName || !lastName || !email || !password) {
      setMsg({ type: "error", text: "All fields are required" })
      return
    }
    if (!allValid) {
      setMsg({ type: "error", text: "Password does not meet rules" })
      return
    }
    setConfirmOpen(true)
  }

  const saveChanges = async () => {
    const users = JSON.parse(localStorage.getItem("bms_customers") || "[]")

    // Duplicate email check (exclude current)
    if (users.some(u => u.email === email && u.userId !== userId)) {
      setMsg({ type: "error", text: "Email already in use by another user" })
      setConfirmOpen(false)
      return
    }

    const editedAt = new Date().toISOString()
    const editedBy = employee ? `${employee.firstName || ""} ${employee.lastName || ""}`.trim() : "Unknown"

    const updated = users.map(u =>
      u.userId === userId
        ? { ...u, firstName, lastName, email, password, editedAt, editedBy }
        : u
    )

    // --- API READY (commented) ---
    /*
    try {
      await axios.put(`/api/users/${userId}`, {
        firstName, lastName, email, password, editedAt, editedBy
      })
    } catch (err) {
      setMsg({ type: "error", text: "Server error, try again later" })
      setConfirmOpen(false)
      return
    }
    */

    localStorage.setItem("bms_customers", JSON.stringify(updated))
    setConfirmOpen(false)
    nav("/view-users")
  }

  if (loading) {
    return (
      <DashboardLayout theme={theme} setTheme={setTheme}>
        <div className="cu-container"><p className="eu-loading">Loading...</p></div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout theme={theme} setTheme={setTheme}>
      <div className="cu-container">
        <h2 className="cu-title">Edit Customer</h2>
        <p className="cu-subtitle">Update details. Locked fields cannot be edited.</p>

        {msg.text && <div className={`cu-msg ${msg.type}`}>{msg.text}</div>}

        <form className="cu-form" onSubmit={openConfirm}>
          {/* Locked fields — same UI as Create User, darker bg + lock icon (L1) */}
          <div className="cu-row">
            <label>User ID</label>
            <div className="eu-input locked">
              <input type="text" value={userId} disabled />
              <span className="lock" aria-hidden></span>
            </div>
          </div>

          <div className="cu-row">
            <label>SSN ID</label>
            <div className="eu-input locked">
              <input type="text" value={formatSSN(ssn)} disabled />
              <span className="lock" aria-hidden></span>
            </div>
          </div>

          <div className="cu-row">
            <label>Account Number</label>
            <div className="eu-input locked">
              <input type="text" value={accountNo} disabled />
              <span className="lock" aria-hidden></span>
            </div>
          </div>

          {/* Editable fields (match CreateUser UI) */}
          <div className="cu-row">
            <label>First Name</label>
            <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
          </div>

          <div className="cu-row">
            <label>Last Name</label>
            <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} />
          </div>

          <div className="cu-row">
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>

          <div className="cu-row">
            <label>Password</label>
            <div className="cu-input-box">
              <input
                type={showPass ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button type="button" onClick={() => setShowPass(!showPass)}>
                {showPass ? "Hide" : "Show"}
              </button>
            </div>

            {/* Live Password Rules */}
            <div className="pass-rules">
              <p className={rules.length ? "valid" : "invalid"}>
                {rules.length ? "✓" : "✖"} Minimum 10 characters
              </p>
              <p className={rules.upper ? "valid" : "invalid"}>
                {rules.upper ? "✓" : "✖"} At least 1 uppercase letter
              </p>
              <p className={rules.number ? "valid" : "invalid"}>
                {rules.number ? "✓" : "✖"} At least 1 number
              </p>
              <p className={rules.special ? "valid" : "invalid"}>
                {rules.special ? "✓" : "✖"} At least 1 special character
              </p>
            </div>
          </div>

          <div className="eu-actions">
            <button type="button" className="eu-btn ghost" onClick={() => nav("/view-users")}>Cancel</button>
            <button type="submit" className="eu-btn primary" disabled={!allValid}>Save Changes</button>
          </div>
        </form>
      </div>

      {/* Confirm Save Modal — M1 (Black & Gold) */}
      {confirmOpen && (
        <div className="eu-modal-backdrop" onClick={() => setConfirmOpen(false)}>
          <div className="eu-modal" onClick={(e) => e.stopPropagation()}>
            <h3 className="m-title">Save changes permanently?</h3>
            <p className="m-text">These updates will <b>hard save</b> the customer record.</p>
            <div className="m-actions">
              <button className="btn ghost" onClick={() => setConfirmOpen(false)}>No</button>
              <button className="btn warn" onClick={saveChanges}>Yes, save</button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}

function formatSSN(ssn) {
  if (!ssn) return ""
  return ssn.replace(/\D/g, "").replace(/(\d{4})(\d{4})(\d{4})/, "$1 $2 $3")
}
