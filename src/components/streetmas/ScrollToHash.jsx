import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// React Router doesn't scroll to #hash on client-side navigation.
// Handles home-page anchors only (e.g. /#streetmas); /get-involved manages its own.
export default function ScrollToHash() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    if (pathname !== '/' || !hash) return
    const t = setTimeout(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 50)
    return () => clearTimeout(t)
  }, [pathname, hash, key])
  return null
}
