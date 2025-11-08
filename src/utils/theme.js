export function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme)
  localStorage.setItem("bms_theme", theme)
}

export function loadTheme() {
  const theme = localStorage.getItem("bms_theme") || "dark"
  applyTheme(theme)
  return theme
}
