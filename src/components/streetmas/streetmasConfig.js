// Single source of truth for the Streetmas 3.0 campaign.
//
// Phases (see getStreetmasPhase):
//   'upcoming'  before startsAt          → countdown, floating pill, nav tag
//   'live'      startsAt → endsAt        → "happening now", floating pill, nav tag
//   'thanks'    endsAt → thanksUntil     → thank-you recap in the spotlight, nav tag
//   'over'      after thanksUntil        → everything Streetmas hides itself

export const STREETMAS = {
  name: 'Streetmas 3.0',
  tagline: 'Spreading Love. Sharing Hope. Inspiring Lives.',
  goal: 500,
  // Ghana is UTC+0 all year.
  startsAt: new Date('2026-12-26T08:00:00Z'),
  endsAt: new Date('2026-12-28T00:00:00Z'),
  thanksUntil: new Date('2027-01-31T00:00:00Z'),
  // Takoradi (Dec 27) was planned but could not go ahead.
  stops: [
    { city: 'Cape Coast', day: 'Sat', date: 'Dec 26', iso: '2026-12-26' },
  ],
  gives: [
    { label: 'Hot meals & drinks' },
    { label: 'Encouragement & motivation' },
    { icon: '🎁', label: 'Christmas cheer' },
  ],
  // Based on the donate page's own rate: GH₵ 50 feeds 5 children.
  costPerChild: 10,
  giftTiers: [1, 5, 10, 50],
  // Numbers as printed on the public flyer.
  sponsorPhones: ['0245878603', '0550251027', '0544411364'],
  // Confirmed sponsors. The strip stays hidden while this is empty.
  // e.g. { name: 'Jachin Foods', logo: '/sponsors/jachin.png', url: 'https://…' } (logo and url optional)
  sponsors: [],
  // Result (approximate); shown in the thank-you recap instead of the goal.
  mealsShared: 250,
  flyer: '/projects/streetmas3.jpg',
  thanksFlyer: '/projects/streetmas3-thanks.jpg',
  url: 'https://klintinspiresafrica.com/#streetmas',
  shareText:
    'This Christmas, Klint Inspires Africa is taking love to the streets! Streetmas 3.0 feeds 500 street-connected children: Dec 26 in Cape Coast. Support, volunteer or share:',
}

export function getStreetmasPhase(now = Date.now()) {
  if (now < STREETMAS.startsAt.getTime()) return 'upcoming'
  if (now < STREETMAS.endsAt.getTime()) return 'live'
  if (now < STREETMAS.thanksUntil.getTime()) return 'thanks'
  return 'over'
}

// True while the outreach is still ahead or happening (drives the promo bits).
export function isStreetmasLive(now = Date.now()) {
  const p = getStreetmasPhase(now)
  return p === 'upcoming' || p === 'live'
}

// True while anything Streetmas should be on the site (promo or thank-you).
export function isStreetmasVisible(now = Date.now()) {
  return getStreetmasPhase(now) !== 'over'
}

export function daysToGoLabel(cd) {
  if (cd.done) return 'Happening now'
  if (cd.days === 0) return 'Starts today'
  return `${cd.days} day${cd.days === 1 ? '' : 's'} to go`
}

// ── Add to calendar (all-day events; the flyer gives no start time) ──
const ymd = (iso) => iso.replaceAll('-', '')
const nextDay = (iso) => {
  const d = new Date(`${iso}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + 1)
  return d.toISOString().slice(0, 10)
}
const calTitle = (stop) => `Streetmas 3.0 – ${stop.city}`
const calDetails =
  'Klint Inspires Africa feeds 500 street-connected children with food, encouragement and Christmas cheer. Details: https://klintinspiresafrica.com/#streetmas'

export function googleCalendarUrl(stop) {
  const p = new URLSearchParams({
    action: 'TEMPLATE',
    text: calTitle(stop),
    dates: `${ymd(stop.iso)}/${ymd(nextDay(stop.iso))}`,
    details: calDetails,
    location: `${stop.city}, Ghana`,
  })
  return `https://calendar.google.com/calendar/render?${p}`
}

export function icsDataUrl(stop) {
  const esc = (s) => s.replace(/[,;\\]/g, (m) => `\\${m}`)
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Klint Inspires Africa//Streetmas 3.0//EN',
    'BEGIN:VEVENT',
    `UID:streetmas3-${stop.iso}@klintinspiresafrica.com`,
    'DTSTAMP:20261201T000000Z',
    `DTSTART;VALUE=DATE:${ymd(stop.iso)}`,
    `DTEND;VALUE=DATE:${ymd(nextDay(stop.iso))}`,
    `SUMMARY:${esc(calTitle(stop))}`,
    `DESCRIPTION:${esc(calDetails)}`,
    `LOCATION:${esc(`${stop.city}, Ghana`)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`
}
