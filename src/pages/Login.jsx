import { useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import "../styles/login.css"

// TEMP DUMMY DB (REMOVE WHEN CONNECTING API)
// FROM HERE
const dummyUsers = [
  { id: "001", password: "Admin@12345", role: "SUPER_ADMIN", firstName: "Tharun", lastName: "R" },
  { id: "002", password: "Emp@12345", role: "ADMIN", firstName: "Suresh", lastName: "Kumar" },
  { id: "12345", password: "User@12345", role: "USER", firstName: "Arjun", lastName: "Reddy" },
]
// TO HERE

export default function Login() {
  const nav = useNavigate()
  const [show, setShow] = useState(false)
  const [error, setError] = useState("")

  const idRef = useRef(null)
  const pwRef = useRef(null)

  const handleLogin = (e) => {
    e.preventDefault()
    const enteredId = (idRef.current?.value || "").trim()
    const enteredPw = pwRef.current?.value || ""

    const user = dummyUsers.find(u => u.id === enteredId)

    if (!user) {
      setError("No user found with this ID")
      return
    }

    if (user.password !== enteredPw) {
      setError("Invalid credentials")
      return
    }

    setError("")

    // SAVE USER INFO FOR DASHBOARD WELCOME
    const loggedUser = {
      id: user.id,
      role: user.role,
      firstName: user.firstName,
      lastName: user.lastName,
    }

    localStorage.setItem("bms_user", JSON.stringify(loggedUser))

    nav("/dashboard")
  }

  return (
    <div className="login-wrap">
      <form className="login-card" onSubmit={handleLogin} noValidate>

        <h1 className="login-title">BMS</h1>
        <p className="login-subtitle">Trust in every transaction</p>

        {error && <div className="error-box">{error}</div>}

        <label className="login-label">Login ID</label>
        <input
          ref={idRef}
          className="login-input"
          placeholder="Enter Login ID"
          required
        />

        <label className="login-label" style={{ marginTop: 14 }}>Password</label>
        <div className="input-wrap">
          <input
            ref={pwRef}
            type={show ? "text" : "password"}
            className="login-input"
            placeholder="Enter Password"
            required
          />
          <button
            type="button"
            className="eye-btn"
            onClick={() => setShow(s => !s)}
            aria-label="Toggle Password"
          >
            {show ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-5 0-9.27-3.11-11-8 0-1.26.32-2.45.9-3.5" />
                <path d="M1 1l22 22" />
                <path d="M9.88 9.88A3 3 0 0 0 12 15a3 3 0 0 0 2.12-.88" />
                <path d="M22.11 12.89A11 11 0 0 0 12 4c-1.64 0-3.2.31-4.65.88" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        </div>

        <button className="login-btn" type="submit">Login</button>
      </form>
    </div>
  )
}
