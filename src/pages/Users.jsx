import { useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import DashboardLayout from "../layout/DashboardLayout"
import "../styles/users.css"
// import axios from "axios" // ← Uncomment when backend is ready

export default function Users({ theme, setTheme }) {
  const nav = useNavigate()
  const [rawUsers, setRawUsers] = useState([])
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)
  const [perPage] = useState(5)

  const [delModalOpen, setDelModalOpen] = useState(false)
  const [delStep, setDelStep] = useState(1)
  const [targetUser, setTargetUser] = useState(null)

  useEffect(() => {
    const cached = JSON.parse(localStorage.getItem("bms_customers") || "[]")
    setRawUsers(cached)
  }, [])

  const filtered = useMemo(() => {
    if (!search.trim()) return rawUsers
    const q = search.trim().toLowerCase()
    return rawUsers.filter(u => {
      const fullName = `${u.firstName} ${u.lastName}`.toLowerCase()
      return (
        (u.userId || "").toLowerCase().includes(q) ||
        (u.email || "").toLowerCase().includes(q) ||
        (u.ssn || "").toLowerCase().includes(q) ||
        fullName.includes(q) ||
        (u.accountNo || "").toLowerCase().includes(q)
      )
    })
  }, [rawUsers, search])

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  const pageSafe = Math.min(page, totalPages)
  const start = (pageSafe - 1) * perPage
  const pageRows = filtered.slice(start, start + perPage)

  useEffect(() => { setPage(1) }, [search])

  const openDelete = (user) => {
    setTargetUser(user)
    setDelStep(1)
    setDelModalOpen(true)
  }
  const nextDeleteStep = () => setDelStep(2)

  const performDelete = async () => {
    if (!targetUser) return
    // --- API READY (commented) ---
    // try { await axios.delete(`/api/users/${targetUser.userId}`) } catch(e){ return }
    const updated = rawUsers.filter(u => u.userId !== targetUser.userId)
    localStorage.setItem("bms_customers", JSON.stringify(updated))
    setRawUsers(updated)
    setDelModalOpen(false)
    setTargetUser(null)
    setDelStep(1)
  }

  return (
    <DashboardLayout theme={theme} setTheme={setTheme}>
      <div className="vu-wrap">
        <div className="vu-head">
          <div>
            <br></br>
            <br></br>
            <h2 className="vu-title">Customers</h2>
            <p className="vu-sub">View, search and manage customer accounts.</p>
          </div>
          <div className="vu-search">
            <input
              type="text"
              placeholder="Search by Name, User ID, SSN, Email, Account No"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="vu-table-card">
          <table className="vu-table">
            <thead>
              <tr>
                <th>User ID</th>
                <th>Name</th>
                <th>SSN</th>
                <th>Account No</th>
                <th>Email</th>
                <th>Status</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pageRows.length === 0 ? (
                <tr>
                  <td colSpan="7" className="vu-empty">No users found.</td>
                </tr>
              ) : (
                pageRows.map((u) => (
                  <tr key={u.userId}>
                    <td>{u.userId}</td>
                    <td>{u.firstName} {u.lastName}</td>
                    <td>{formatSSN(u.ssn)}</td>
                    <td>{u.accountNo}</td>
                    <td>{u.email}</td>
                    <td><span className="badge badge-ok">Active</span></td>
                    <td className="vu-actions">
                      <button className="action ghost" title="View">View</button>
                      <button
                        className="action ghost"
                        title="Edit"
                        onClick={() => nav(`/edit-user/${u.userId}`)}
                      >
                        Edit
                      </button>
                      <button className="action danger" title="Delete" onClick={() => openDelete(u)}>Delete</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          <div className="vu-pager">
            <button
              className="pg-btn"
              disabled={pageSafe === 1}
              onClick={() => setPage(p => Math.max(1, p - 1))}
            >
              Prev
            </button>
            <span className="pg-info">Page {pageSafe} / {totalPages}</span>
            <button
              className="pg-btn"
              disabled={pageSafe === totalPages}
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {delModalOpen && (
        <div className="vu-modal-backdrop" onClick={() => setDelModalOpen(false)}>
          <div className="vu-modal" onClick={(e) => e.stopPropagation()}>
            {delStep === 1 ? (
              <>
                <h3 className="m-title">Delete this user?</h3>
                <p className="m-text">
                  You are about to remove <b>{targetUser?.firstName} {targetUser?.lastName}</b> ({targetUser?.userId}).
                </p>
                <div className="m-actions">
                  <button className="btn ghost" onClick={() => setDelModalOpen(false)}>No</button>
                  <button className="btn warn" onClick={nextDeleteStep}>Yes, continue</button>
                </div>
              </>
            ) : (
              <>
                <h3 className="m-title">Are you absolutely sure?</h3>
                <p className="m-text">
                  This will <b>permanently delete</b> the user from the database. This action cannot be undone.
                </p>
                <div className="m-actions">
                  <button className="btn ghost" onClick={() => setDelModalOpen(false)}>No</button>
                  <button className="btn danger" onClick={performDelete}>Yes, delete permanently</button>
                </div>
              </>
            )}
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
