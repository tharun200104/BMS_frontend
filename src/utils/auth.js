export function saveSession(data) {
  localStorage.setItem("bms_session", JSON.stringify(data))
}

export function getSession() {
  const raw = localStorage.getItem("bms_session")
  if (!raw) return null
  try { return JSON.parse(raw) } catch { return null }
}

export function clearSession() {
  localStorage.removeItem("bms_session")
}
