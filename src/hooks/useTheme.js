import { useState, useEffect } from "react"
import { applyTheme, loadTheme } from "../utils/theme"

export default function useTheme() {
  const [theme, setTheme] = useState(loadTheme())

  const switchTheme = () => {
    const next = theme === "light" ? "dark" : theme === "dark" ? "black" : "light"
    setTheme(next)
    applyTheme(next)
  }

  useEffect(() => {
    applyTheme(theme)
  }, [])

  return { theme, switchTheme }
}
