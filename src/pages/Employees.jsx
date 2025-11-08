import useSession from "../hooks/useSession"

export default function Employees() {
  const session = useSession()
  return (
    <div className="container">
      <div className="card" style={{ marginBottom: 16 }}>
        <div style={{ fontWeight: 700, marginBottom: 4 }}>Logged in</div>
        <div className="helper">Name: {session?.name} • Role: {session?.role} • ID: {session?.employeeId}</div>
      </div>

      <div className="card">
        <h2>Employees</h2>
        <p className="helper">List, create, edit, promote/demote, delete — coming next.</p>
      </div>
    </div>
  )
}
