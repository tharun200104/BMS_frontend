import Sidebar from "../components/Sidebar"

export default function DashboardLayout({ children, theme, setTheme }) {
  return (
    <div className="layout-container">
      <Sidebar theme={theme} setTheme={setTheme} />
      <main className="layout-content">
        {children}
      </main>
    </div>
  )
}
