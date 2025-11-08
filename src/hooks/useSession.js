import { useEffect, useState } from "react"
import { getSession } from "../utils/auth"

export default function useSession() {
  const [session, setSession] = useState(getSession())

  useEffect(() => {
    const interval = setInterval(() => {
      setSession(getSession())
    }, 500)

    return () => clearInterval(interval)
  }, [])

  return session
}
