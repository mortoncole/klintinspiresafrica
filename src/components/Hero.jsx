import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { STREETMAS, isStreetmasLive, daysToGoLabel } from './streetmas/streetmasConfig'
import useCountdown from './streetmas/useCountdown'

const DURATION = 5000
const FEATURE_DURATION = 60000

const slides = [
  {
    image: "/gallery/streetmas2/1.jpg",
    flyer: STREETMAS.flyer,
    countdown: true,
    badge: "Outreach · Dec 26–27, 2026",
    headline: "Streetmas 3.0",
    accent: "Feeding 500 Lives.",
    sub: "December 26 at Cape Coast and December 27 at Takoradi - feeding street children and families with food and encouragement during the festive season.",
    primary: { label: "Support the Mission", to: "/get-involved#donate" },
    secondary: { label: "Volunteer", to: "/get-involved#volunteer" },
    tertiary: { label: "See the plan ↓", to: "/#streetmas" },
  },
  {
    image: "/THANK YOU.jpeg",
    badge: "Summit, August 2026",
    headline: "African Young Leaders",
    accent: "Summit Concluded.",
    sub: "A historic inaugural event at St. Thomas Social Center in Obuasi bringing together youth, leaders, and changemakers. Massive turnout, powerful keynotes, and lasting impact on the next generation of African leaders.",
    primary: { label: "View Event Highlights", to: "/gallery/ayls" },
    secondary: { label: "See the Impact", to: "/gallery" },
  },
  {
    image: "/gallery/padagirl/wide5.JPG",
    badge: "Health, May 2026",
    headline: "Pad a Girl",
    accent: "Mission Complete.",
    sub: "500+ JHS girls reached at Independence School Park, Obuasi East. Pads distributed, hygiene education delivered.",
    primary: { label: "See the Gallery", to: "/gallery" },
    secondary: { label: "Support Us", to: "/get-involved#donate" },
  },
  {
    image: "/hero-bg.jpg",
    badge: "Our Mission",
    headline: "Inspiring Hope.",
    accent: "Changing Lives.",
    sub: "Klint Inspires empowers African youth and communities through education, outreach, and compassion.",
    primary: { label: "View Our Projects", to: "/projects" },
    secondary: { label: "Donate Now", to: "/get-involved#donate" },
  },
  {
    image: "/projects/streetmas2.jpg",
    badge: "Outreach, 2025",
    headline: "1000+ Lives Touched",
    accent: "This Christmas.",
    sub: "Streetmas 2.0 brought meals, gifts, and hope to street-connected youth across Accra. Bigger and bolder than ever.",
    primary: { label: "See the Impact", to: "/projects" },
    secondary: { label: "Support Us", to: "/get-involved#donate" },
  },
  {
    image: "/projects/edu1.jpg",
    badge: "Outreach, 2023",
    headline: "Because Every Child",
    accent: "Deserves to Smile.",
    sub: "Elite Day with the Orphans brought joy, gifts, and unforgettable memories to the Adullam Orphanage in Obuasi.",
    primary: { label: "See Our Work", to: "/projects" },
    secondary: { label: "Donate Now", to: "/get-involved#donate" },
  },
]

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const intervalRef = useRef(null)
  const cd = useCountdown(STREETMAS.startsAt)
  const streetmasLive = isStreetmasLive(cd.now)

  const goTo = (i) => setCurrent(i)
  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length)
  const next = () => setCurrent((c) => (c + 1) % slides.length)

  useEffect(() => {
    if (paused) return
    const duration = current === 0 ? FEATURE_DURATION : DURATION
    intervalRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length)
    }, duration)
    return () => clearInterval(intervalRef.current)
  }, [paused, current])

  const slide = slides[current]

  return (
    <section
      className="relative w-full min-h-screen flex flex-col overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Background layers — crossfade */}
      {slides.map((s, i) => (
        <div
          key={i}
          className={`absolute inset-0 bg-center bg-cover bg-brand-navy transition-opacity duration-1000 ${
            i === current ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ backgroundImage: `url('${s.image}')` }}
        />
      ))}

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to right, rgba(10,18,35,0.85) 0%, rgba(10,18,35,0.60) 55%, rgba(10,18,35,0.30) 100%)',
        }}
      />

      {/* Slide content — key forces re-mount → restarts animation */}
      <div className="relative z-10 flex flex-col justify-center flex-1 pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-24 md:py-36">
          <div key={current} className="flex items-center gap-12">
          <div className="max-w-2xl animate-slide_up">
            {/* Badge */}
            <div className="flex flex-wrap items-center gap-2 mb-5">
              <span className="inline-block text-brand-orange text-xs font-bold uppercase tracking-widest border border-brand-orange/50 rounded-full px-4 py-1">
                {slide.badge}
              </span>
              {slide.countdown && streetmasLive && (
                <span className="inline-flex items-center gap-2 bg-brand-orange text-white text-xs font-black uppercase tracking-widest rounded-full px-4 py-1 shadow-lg">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-white opacity-75 motion-safe:animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                  </span>
                  {daysToGoLabel(cd)}
                </span>
              )}
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold italic leading-tight text-white drop-shadow-lg mb-4">
              {slide.headline}{' '}
              <span className="text-brand-orange not-italic">{slide.accent}</span>
            </h1>

            {/* Sub */}
            <p 
              className={`text-base sm:text-lg text-white/80 mb-10 max-w-md leading-relaxed ${
                current === 0 ? 'font-bold' : 'font-medium'
              }`}
            >
              {slide.sub}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              {slide.primary.isExternal ? (
                <a
                  href={slide.primary.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-3 rounded-full bg-brand-orange text-white font-bold text-sm sm:text-base uppercase tracking-wide hover:bg-brand-orange-dark transition-colors duration-200 shadow-lg"
                >
                  {slide.primary.label}
                </a>
              ) : (
                <Link
                  to={slide.primary.to}
                  className="px-7 py-3 rounded-full bg-brand-orange text-white font-bold text-sm sm:text-base uppercase tracking-wide hover:bg-brand-orange-dark transition-colors duration-200 shadow-lg"
                >
                  {slide.primary.label}
                </Link>
              )}
              {slide.secondary && (
                <Link
                  to={slide.secondary.to}
                  className="px-7 py-3 rounded-full border-2 border-white/40 hover:border-brand-orange hover:text-brand-orange text-white font-bold text-sm sm:text-base uppercase tracking-wide transition-colors duration-200"
                >
                  {slide.secondary.label}
                </Link>
              )}
              {slide.tertiary && streetmasLive && (
                <Link
                  to={slide.tertiary.to}
                  className="px-4 py-3 text-white/80 hover:text-brand-orange font-bold text-sm sm:text-base uppercase tracking-wide underline underline-offset-4 decoration-brand-orange transition-colors duration-200"
                >
                  {slide.tertiary.label}
                </Link>
              )}
            </div>
          </div>

          {/* Flyer card (desktop only; the spotlight section shows it on mobile) */}
          {slide.flyer && (
            <Link
              to="/#streetmas"
              aria-label="See Streetmas 3.0 details"
              className="hidden lg:block flex-shrink-0 ml-auto w-[340px] xl:w-[380px] animate-slide_up"
            >
              <img
                src={slide.flyer}
                alt="Streetmas 3.0 flyer"
                className="rounded-3xl shadow-2xl ring-4 ring-white/90 rotate-3 hover:rotate-0 hover:scale-[1.03] transition-transform duration-500 motion-safe:animate-float"
              />
            </Link>
          )}
          </div>
        </div>
      </div>

      {/* Bottom controls */}
      <div className="absolute bottom-0 left-0 right-0 z-20 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-3">
          {/* Dot indicators */}
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-400 ${
                i === current
                  ? 'w-8 bg-brand-orange'
                  : 'w-2.5 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}

          {/* Slide counter */}
          <span className="ml-2 text-white/40 text-xs font-semibold tabular-nums">
            {String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </span>

          {/* Prev / Next arrows */}
          <div className="ml-auto flex gap-2">
            <button
              onClick={prev}
              aria-label="Previous slide"
              className="w-9 h-9 rounded-full border border-white/25 hover:border-brand-orange hover:text-brand-orange text-white/70 flex items-center justify-center transition-all duration-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={next}
              aria-label="Next slide"
              className="w-9 h-9 rounded-full border border-white/25 hover:border-brand-orange hover:text-brand-orange text-white/70 flex items-center justify-center transition-all duration-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Progress bar — key resets the animation on each slide change */}
        <div className="mt-4 h-0.5 w-full bg-white/10">
          <div
            key={`${current}-${paused}`}
            className="h-full bg-brand-orange"
            style={
              paused
                ? { width: '0%' }
                : {
                    animation: `hero_progress ${current === 0 ? FEATURE_DURATION : DURATION}ms linear forwards`,
                  }
            }
          />
        </div>
      </div>
    </section>
  )
}
