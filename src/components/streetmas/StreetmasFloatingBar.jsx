import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { STREETMAS, isStreetmasLive, daysToGoLabel } from './streetmasConfig'
import useCountdown from './useCountdown'

const DISMISS_KEY = 'streetmas3Dismissed'

export default function StreetmasFloatingBar() {
  const cd = useCountdown(STREETMAS.startsAt)
  const { pathname } = useLocation()
  const [ready, setReady] = useState(false)
  const [dismissed, setDismissed] = useState(() => sessionStorage.getItem(DISMISS_KEY) === '1')

  const [scrolledPast, setScrolledPast] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 2500)
    return () => clearTimeout(t)
  }, [])

  // On the home page the hero + spotlight already shout about Streetmas,
  // so only show the pill once the visitor has scrolled past them.
  useEffect(() => {
    const onScroll = () => {
      const spot = document.getElementById('streetmas')
      const limit = spot ? spot.offsetTop + spot.offsetHeight - window.innerHeight : window.innerHeight
      setScrolledPast(window.scrollY > limit)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  // Re-read on every tick so the pill appears once the cookie banner is answered.
  const cookieAnswered = typeof window !== 'undefined' && !!localStorage.getItem('cookieConsent')

  if (!ready || dismissed || !cookieAnswered || !isStreetmasLive(cd.now)) return null
  // Not on the donate page itself: it's already where the pill would send people.
  if (pathname === '/get-involved') return null
  if (pathname === '/' && !scrolledPast) return null

  const dismiss = () => {
    sessionStorage.setItem(DISMISS_KEY, '1')
    setDismissed(true)
  }

  return (
    <div className="fixed bottom-4 right-4 left-4 sm:left-auto z-40 motion-safe:animate-slide_in_right">
      <div className="flex items-center gap-3 bg-brand-navy text-white rounded-full shadow-2xl ring-2 ring-brand-orange pl-4 pr-2 py-2 sm:max-w-md">
        <span className="text-2xl motion-safe:animate-bounce" aria-hidden>🎄</span>
        <Link to="/#streetmas" className="flex-1 min-w-0 leading-tight">
          <p className="text-sm font-black truncate">
            Streetmas 3.0 <span className="text-brand-orange">· {daysToGoLabel(cd)}</span>
          </p>
          <p className="text-[11px] text-white/70 truncate">Feeding 500 children · Cape Coast & Takoradi</p>
        </Link>
        <Link
          to="/get-involved#donate"
          className="flex-shrink-0 px-4 py-2 rounded-full bg-brand-orange hover:bg-brand-orange-dark text-white text-xs font-black uppercase tracking-wide transition-colors"
        >
          Support →
        </Link>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss Streetmas announcement"
          className="flex-shrink-0 w-7 h-7 rounded-full text-white/60 hover:text-white hover:bg-white/10 text-sm"
        >
          ✕
        </button>
      </div>
    </div>
  )
}
