import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { STREETMAS, getStreetmasPhase, googleCalendarUrl, icsDataUrl } from './streetmasConfig'
import useCountdown from './useCountdown'

const journey = [
  ...[1, 2, 3, 4, 5].map((n) => ({ src: `/gallery/streetmas1/${n}.jpg`, tag: '1.0 · 2024' })),
  ...[1, 2, 3, 4, 5].map((n) => ({ src: `/gallery/streetmas2/${n}.jpg`, tag: '2.0 · 2025' })),
]

const flakes = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  delay: `${(i * 1.3) % 12}s`,
  duration: `${10 + (i % 5) * 2}s`,
  size: 8 + (i % 4) * 4,
}))

function Tile({ value, label }) {
  const v = String(value).padStart(2, '0')
  return (
    <div className="flex flex-col items-center" style={{ perspective: 400 }}>
      <div
        key={v}
        className="w-16 h-20 sm:w-24 sm:h-28 rounded-2xl bg-white text-brand-navy shadow-2xl flex items-center justify-center text-3xl sm:text-5xl font-black tabular-nums motion-safe:animate-flip"
      >
        {v}
      </div>
      <span className="mt-2 text-white/80 text-[10px] sm:text-xs font-bold uppercase tracking-widest">{label}</span>
    </div>
  )
}

export default function StreetmasSpotlight() {
  const cd = useCountdown(STREETMAS.startsAt)
  const [lightbox, setLightbox] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!lightbox) return
    const onKey = (e) => e.key === 'Escape' && setLightbox(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox])

  const phase = getStreetmasPhase(cd.now)
  if (phase === 'over') return null
  const thanks = phase === 'thanks'
  const flyer = thanks ? STREETMAS.thanksFlyer : STREETMAS.flyer
  const flyerAlt = thanks
    ? 'Streetmas 3.0 Cape Coast Edition: thank you to all our sponsors and partners'
    : 'Streetmas 3.0 flyer'

  const waHref = `https://wa.me/?text=${encodeURIComponent(`${STREETMAS.shareText} ${STREETMAS.url}`)}`

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(STREETMAS.url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard blocked: ignore */
    }
  }

  return (
    <section
      id="streetmas"
      className="relative overflow-hidden scroll-mt-24 bg-gradient-to-br from-brand-navy via-[#1e2a5a] to-brand-orange-dark text-white"
    >
      {/* Falling snow */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden motion-safe:block">
        {flakes.map((f, i) => (
          <span
            key={i}
            className="absolute top-0 text-white/40 animate-snow_fall"
            style={{ left: f.left, animationDelay: f.delay, animationDuration: f.duration, fontSize: f.size }}
          >
            ❄
          </span>
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="grid lg:grid-cols-[1.25fr_1fr] gap-14 items-center">
          {/* ── Left ── */}
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur rounded-full px-4 py-1.5 mb-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-orange" />
              </span>
              <span className="text-xs font-bold uppercase tracking-widest">
                {phase === 'upcoming' ? 'Coming this Christmas' : phase === 'live' ? 'Happening now' : 'Thank you, Ghana'}
              </span>
            </div>

            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[0.95] tracking-tight">
              STREET<span className="text-brand-orange">MAS</span>{' '}
              <span className="inline-block bg-brand-orange text-white rounded-2xl px-3 py-1 text-4xl sm:text-5xl align-middle -rotate-3 shadow-lg">
                3.0
              </span>
            </h2>
            <p className="mt-4 text-lg sm:text-xl font-semibold text-white/90">{STREETMAS.tagline}</p>

            {/* Countdown */}
            <div className="mt-10">
              {thanks ? (
                <div className="max-w-xl">
                  <p className="text-3xl sm:text-4xl font-black text-brand-orange">Thank you for making Streetmas 3.0 happen! 🎄</p>
                  <p className="mt-3 text-white/85 text-base sm:text-lg leading-relaxed">
                    To all our sponsors, partners, donors and volunteers: because of your generosity, people living on
                    the streets of Cape Coast received not only a meal, but a reminder that they are seen and cared for.
                  </p>
                </div>
              ) : phase === 'live' ? (
                <p className="text-3xl sm:text-4xl font-black text-brand-orange">We're on the streets right now! 🎄</p>
              ) : (
                <>
                  <div className="flex gap-3 sm:gap-4">
                    <Tile value={cd.days} label="Days" />
                    <Tile value={cd.hours} label="Hrs" />
                    <Tile value={cd.minutes} label="Mins" />
                    <Tile value={cd.seconds} label="Secs" />
                  </div>
                  <p className="mt-4 text-sm font-bold uppercase tracking-widest text-white/70">until we hit the streets</p>
                </>
              )}
            </div>

            {/* Stops */}
            <div className="mt-10 grid sm:grid-cols-2 gap-4 max-w-xl">
              {STREETMAS.stops.map((s) => (
                <div key={s.city} className="bg-white/10 border border-white/15 backdrop-blur rounded-2xl p-4 hover:bg-white/15 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-white text-brand-navy flex flex-col items-center justify-center leading-none shadow">
                      <span className="text-[10px] font-bold uppercase text-brand-orange">{s.day}</span>
                      <span className="text-lg font-black">{s.date.split(' ')[1]}</span>
                      <span className="text-[10px] font-bold uppercase">Dec</span>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest text-white/60 font-bold">
                        {thanks ? '✓ Done' : '📍 Location'}
                      </p>
                      <p className="text-xl font-extrabold">{s.city}</p>
                    </div>
                  </div>
                  {phase === 'upcoming' && (
                    <div className="mt-3 pt-3 border-t border-white/15 flex flex-wrap items-center gap-2">
                      <span className="w-full text-[10px] font-bold uppercase tracking-widest text-white/60">Add to calendar</span>
                      <a
                        href={googleCalendarUrl(s)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-white/15 hover:bg-white hover:text-brand-navy px-3 py-1 text-xs font-bold transition-colors"
                      >
                        Google
                      </a>
                      <a
                        href={icsDataUrl(s)}
                        download={`streetmas3-${s.city.toLowerCase().replace(' ', '-')}.ics`}
                        className="rounded-full bg-white/15 hover:bg-white hover:text-brand-navy px-3 py-1 text-xs font-bold transition-colors"
                      >
                        Apple / Outlook
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Goal */}
            <div className="mt-10 flex flex-wrap items-end gap-x-6 gap-y-4">
              <div>
                {thanks && <p className="text-sm font-bold uppercase tracking-widest text-white/80 mb-1">About</p>}
                <p className="text-6xl sm:text-7xl font-black text-brand-orange leading-none">
                  {thanks ? STREETMAS.mealsShared : STREETMAS.goal}
                </p>
                <p className="text-sm font-bold uppercase tracking-widest text-white/80 mt-1">
                  {thanks ? 'meals shared in Cape Coast' : 'street-connected children'}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {STREETMAS.gives.map((g) => (
                  <span key={g.label} className="bg-white text-brand-navy text-xs sm:text-sm font-bold rounded-full px-3 py-1.5 shadow">
                    {g.icon ? `${g.icon} ` : ''}{g.label}
                  </span>
                ))}
              </div>
            </div>

            {/* What your gift does */}
            {!thanks && (
              <div className="mt-10">
                <p className="text-xs font-bold uppercase tracking-widest text-white/70 mb-3">What your gift does</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl">
                  {STREETMAS.giftTiers.map((kids) => (
                    <Link
                      key={kids}
                      to="/get-involved#donate"
                      className="group rounded-2xl border border-white/20 bg-white/10 backdrop-blur p-4 text-center hover:bg-white hover:text-brand-navy hover:-translate-y-1 transition-all duration-300"
                    >
                      <p className="text-2xl font-black text-brand-orange">
                        GH₵ {(kids * STREETMAS.costPerChild).toLocaleString()}
                      </p>
                      <p className="mt-1 text-xs font-bold">
                        feeds {kids} {kids === 1 ? 'child' : 'children'}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* CTAs */}
            <div className="mt-10 flex flex-wrap gap-3">
              {thanks ? (
                <Link
                  to="/gallery"
                  className="px-8 py-4 rounded-full bg-brand-orange hover:bg-brand-orange-dark text-white font-black uppercase tracking-wide shadow-xl transition-colors"
                >
                  Visit the Gallery
                </Link>
              ) : (
                <Link
                  to="/get-involved#donate"
                  className="px-8 py-4 rounded-full bg-brand-orange hover:bg-brand-orange-dark text-white font-black uppercase tracking-wide shadow-xl motion-safe:animate-pulse_cta"
                >
                  Donate a Meal
                </Link>
              )}
              <Link
                to="/get-involved#volunteer"
                className="px-8 py-4 rounded-full bg-white text-brand-navy hover:bg-white/90 font-black uppercase tracking-wide shadow-xl transition-colors"
              >
                {thanks ? 'Volunteer Next Time' : 'Volunteer'}
              </Link>
              {!thanks && (<>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-4 rounded-full bg-[#25D366] hover:bg-[#1ebe5b] text-white font-bold uppercase tracking-wide shadow-xl transition-colors inline-flex items-center gap-2"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden>
                  <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2z" />
                </svg>
                Share
              </a>
              <button
                type="button"
                onClick={copyLink}
                className="px-6 py-4 rounded-full border-2 border-white/40 hover:border-white text-white font-bold uppercase tracking-wide transition-colors"
              >
                {copied ? 'Link copied ✓' : 'Copy link'}
              </button>
              </>)}
            </div>

            {/* Sponsor contacts */}
            {!thanks && (
              <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                <span className="bg-brand-orange/90 text-white font-bold rounded-full px-3 py-1 text-xs uppercase tracking-wider">
                  Partnerships & sponsorships
                </span>
                {STREETMAS.sponsorPhones.map((p) => (
                  <a key={p} href={`tel:${p}`} className="font-extrabold tracking-wide hover:text-brand-orange transition-colors">
                    {p}
                  </a>
                ))}
              </div>
            )}

            {/* Confirmed sponsors (hidden until any are listed in streetmasConfig.js) */}
            {STREETMAS.sponsors.length > 0 && (
              <div className="mt-8">
                <p className="text-xs font-bold uppercase tracking-widest text-white/70 mb-3">
                  {thanks ? 'Thank you to our sponsors' : 'Proudly supported by'}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  {STREETMAS.sponsors.map((sp) => {
                    const inner = sp.logo ? (
                      <img src={sp.logo} alt={sp.name} className="h-8 w-auto object-contain" />
                    ) : (
                      <span className="text-sm font-extrabold">{sp.name}</span>
                    )
                    const cls =
                      'flex items-center rounded-xl border border-white/25 bg-white/90 text-brand-navy px-4 py-2 shadow hover:bg-white transition-colors'
                    return sp.url ? (
                      <a key={sp.name} href={sp.url} target="_blank" rel="noopener noreferrer" className={cls} title={sp.name}>
                        {inner}
                      </a>
                    ) : (
                      <div key={sp.name} className={cls} title={sp.name}>
                        {inner}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>

          {/* ── Right: flyer ── */}
          <div className="flex justify-center lg:justify-end">
            <button
              type="button"
              onClick={() => setLightbox(true)}
              aria-label="View the Streetmas 3.0 flyer full size"
              className="group relative w-full max-w-sm motion-safe:animate-float"
            >
              <div className="absolute -inset-3 rounded-3xl bg-brand-orange/40 blur-2xl" />
              <img
                src={flyer}
                alt={flyerAlt}
                className="relative rounded-3xl shadow-2xl ring-4 ring-white rotate-3 group-hover:rotate-0 group-hover:scale-[1.02] transition-transform duration-500"
              />
              <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white text-brand-navy text-xs font-bold uppercase tracking-wider rounded-full px-4 py-2 shadow-lg">
                Tap to view flyer
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Journey marquee */}
      <div className="relative px-3 sm:px-6 lg:px-8 pb-14">
        {/* Colour blobs the glass refracts */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-10 left-[8%] h-56 w-56 rounded-full bg-brand-orange/60 blur-3xl motion-safe:animate-blob_drift" />
          <div className="absolute top-6 right-[10%] h-64 w-64 rounded-full bg-sky-400/40 blur-3xl motion-safe:animate-blob_drift [animation-delay:-6s]" />
          <div className="absolute bottom-0 left-[45%] h-48 w-48 rounded-full bg-fuchsia-500/35 blur-3xl motion-safe:animate-blob_drift [animation-delay:-12s]" />
        </div>

        {/* Glass panel */}
        <div
          className="relative max-w-7xl mx-auto overflow-hidden rounded-[2rem] border border-white/25 bg-white/[0.08] backdrop-blur-2xl backdrop-saturate-150 py-7"
          style={{
            boxShadow:
              'inset 0 1px 0 rgba(255,255,255,0.55), inset 0 -1px 0 rgba(255,255,255,0.12), inset 0 0 40px rgba(255,255,255,0.06), 0 25px 60px -15px rgba(0,0,0,0.45)',
          }}
        >
          {/* Specular highlight across the top */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent" />
          {/* Moving sheen */}
          <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/15 to-transparent motion-safe:animate-glass_sheen" />

          <div className="relative flex justify-center mb-6 px-4">
            <p
              className="inline-flex flex-wrap justify-center items-center gap-x-2 gap-y-1 rounded-full border border-white/30 bg-black/20 backdrop-blur-xl px-5 py-2 text-[11px] sm:text-xs font-bold uppercase tracking-[0.25em] text-white"
              style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.5)' }}
            >
              The journey so far
              <span className="text-white/80">· 1.0 → 2.0 (1000+ lives) →</span>
              <span className="rounded-full bg-brand-orange px-2 py-0.5 tracking-wider shadow">3.0</span>
            </p>
          </div>

          <div
            className="relative overflow-hidden"
            style={{
              maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
              WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
            }}
          >
            <div className="flex w-max gap-5 py-2 motion-safe:animate-marquee hover:[animation-play-state:paused]">
              {[...journey, ...journey].map((img, i) => (
                <div
                  key={i}
                  aria-hidden={i >= journey.length}
                  className="group relative flex-shrink-0 rounded-2xl border border-white/30 bg-white/10 backdrop-blur-md p-1.5 transition-transform duration-500 hover:-translate-y-1.5 hover:scale-[1.03]"
                  style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.5), 0 12px 30px -10px rgba(0,0,0,0.5)' }}
                >
                  <div className="relative h-36 w-56 overflow-hidden rounded-xl">
                    <img src={img.src} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    {/* Glass gloss on the photo */}
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-transparent opacity-70" />
                  </div>
                  <span
                    className="absolute top-3 left-3 rounded-full border border-white/30 bg-black/35 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white"
                    style={{ textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}
                  >
                    Streetmas {img.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Streetmas 3.0 flyer"
          className="fixed inset-0 z-[60] bg-black/85 flex items-center justify-center p-4"
          onClick={() => setLightbox(false)}
        >
          <img src={flyer} alt={flyerAlt} className="max-h-[92vh] max-w-full rounded-xl shadow-2xl" />
          <button
            type="button"
            aria-label="Close"
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white text-brand-navy text-xl font-bold"
          >
            ✕
          </button>
        </div>
      )}
    </section>
  )
}
