import { useEffect, useState } from "react"
import DashboardLayout from "../layout/DashboardLayout"
import "../styles/createUser.css"
// import axios from "axios"   // <-- uncomment when backend ready

export default function CreateUser({ theme, setTheme }) {
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [ssn, setSSN] = useState("")
  const [accountNo, setAccountNo] = useState("")
  const [userId, setUserId] = useState("")
  const [msg, setMsg] = useState({ type: "", text: "" })
  const [showPass, setShowPass] = useState(false)

  // ✅ Password Validation Rules
  const rules = {
    length: password.length >= 10,
    upper: /[A-Z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password)
  }

  const allValid = Object.values(rules).every(Boolean)

  // ---- Generate Values Only Once per Page Load (Session Based) ----
  useEffect(() => {
    const savedSSN = sessionStorage.getItem("cu_temp_ssn")
    const savedAcc = sessionStorage.getItem("cu_temp_acc")
    const savedUID = sessionStorage.getItem("cu_temp_uid")

    if (savedSSN && savedAcc && savedUID) {
      setSSN(savedSSN)
      setAccountNo(savedAcc)
      setUserId(savedUID)
    } else {
      generateAll()
    }
  }, [])

  const generateAll = () => {
    const s = generateSSN()
    const a = generateAccountNo()
    const u = generateUserId()

    sessionStorage.setItem("cu_temp_ssn", s)
    sessionStorage.setItem("cu_temp_acc", a)
    sessionStorage.setItem("cu_temp_uid", u)

    setSSN(s)
    setAccountNo(a)
    setUserId(u)
  }

  const generateSSN = () => {
    return Array.from({ length: 12 }, () => Math.floor(Math.random() * 10)).join("")
  }

  const generateAccountNo = () => {
    const digits = Array.from({ length: 12 }, () => Math.floor(Math.random() * 10)).join("")
    return digits.match(/.{1,4}/g).join("-")
  }

  const generateUserId = () => {
    const users = JSON.parse(localStorage.getItem("bms_customers") || "[]")
    const lastId = users.length > 0 ? parseInt(users[users.length - 1].userId.substring(2)) : 1000
    return `CU${lastId + 1}`
  }

  const handleCreate = async (e) => {
    e.preventDefault()

    if (!firstName || !lastName || !email || !password) {
      return setMsg({ type: "error", text: "All fields are required" })
    }

    if (!allValid) {
      return setMsg({ type: "error", text: "Password does not meet rules" })
    }

    const users = JSON.parse(localStorage.getItem("bms_customers") || "[]")

    if (users.some(u => u.email === email)) {
      return setMsg({ type: "error", text: "Email already exists" })
    }

    if (users.some(u => u.ssn === ssn)) {
      return setMsg({ type: "error", text: "SSN ID already exists" })
    }

    const payload = {
      ssn,
      firstName,
      lastName,
      email,
      password,
      accountNo,
      userId,
      createdAt: new Date().toISOString()
    }

    // ---- API Ready Code ----
    /*
    try {
      await axios.post("/api/users", payload)
    } catch (err) {
      return setMsg({ type: "error", text: "Server error, try again later" })
    }
    */

    users.push(payload)
    localStorage.setItem("bms_customers", JSON.stringify(users))

    // Clear session temp values
    sessionStorage.removeItem("cu_temp_ssn")
    sessionStorage.removeItem("cu_temp_acc")
    sessionStorage.removeItem("cu_temp_uid")

    setMsg({ type: "success", text: "User created successfully!" })
    setTimeout(() => setMsg({ type: "", text: "" }), 2500)

    // Clear input fields
    setFirstName("")
    setLastName("")
    setEmail("")
    setPassword("")

    // Generate fresh values for next user
    generateAll()
  }

  return (
    <DashboardLayout theme={theme} setTheme={setTheme}>
      <div className="cu-container">
        
        <h2 className="cu-title">Create New Customer</h2>
        <p className="cu-subtitle">Enter details to register a new customer</p>

        {msg.text && (
          <div className={`cu-msg ${msg.type}`}>
            {msg.text}
          </div>
        )}

        <form className="cu-form" onSubmit={handleCreate}>

          <div className="cu-row">
            <label>SSN ID</label>
            <input type="text" value={ssn} disabled />
          </div>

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

            {/* ✅ Live Password Rules */}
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

          <div className="cu-row">
            <label>Account Number</label>
            <input type="text" value={accountNo} disabled />
          </div>

          <div className="cu-row">
            <label>User ID</label>
            <input type="text" value={userId} disabled />
          </div>

          <button className="cu-btn" type="submit" disabled={!allValid}>
            Create User
          </button>
        </form>
      </div>
    </DashboardLayout>
  )
}
