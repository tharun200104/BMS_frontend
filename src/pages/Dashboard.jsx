import DashboardLayout from "../layout/DashboardLayout"
import "../styles/dashboard.css"
import { Users, UserCheck, AlertCircle } from "lucide-react"

export default function Dashboard({ theme, setTheme }) {
  const user = JSON.parse(localStorage.getItem("bms_user")) || { firstName: "Admin", lastName: "" }

  return (
    <DashboardLayout theme={theme} setTheme={setTheme}>
      <div className="dashboard-home">
        <br></br>
        <br></br>
        <h1 className="dash-title">Welcome, {user.firstName} {user.lastName}</h1>
        <p className="dash-subtitle">Manage customers, employees & operations securely.</p>

        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-icon"><Users size={22} /></div>
            <div className="stat-info"><h3>128</h3><p>Total Users</p></div>
          </div>

          <div className="stat-card">
            <div className="stat-icon"><UserCheck size={22} /></div>
            <div className="stat-info"><h3>06</h3><p>Active Employees</p></div>
          </div>

          <div className="stat-card">
            <div className="stat-icon"><AlertCircle size={22} /></div>
            <div className="stat-info"><h3>03</h3><p>Pending Requests</p></div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
