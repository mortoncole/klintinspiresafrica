// Single source of truth for the Streetmas 3.0 campaign.
// Everything Streetmas-related on the site hides itself once ENDS_AT passes.

export const STREETMAS = {
  name: 'Streetmas 3.0',
  tagline: 'Spreading Love. Sharing Hope. Inspiring Lives.',
  goal: 500,
  // Ghana is UTC+0 all year.
  startsAt: new Date('2026-12-26T08:00:00Z'),
  endsAt: new Date('2026-12-28T00:00:00Z'),
  stops: [
    { city: 'Cape Coast', day: 'Sat', date: 'Dec 26', iso: '2026-12-26' },
    { city: 'Takoradi', day: 'Sun', date: 'Dec 27', iso: '2026-12-27' },
  ],
  gives: [
    { label: 'Hot meals & drinks' },
    { label: 'Encouragement & motivation' },
    { icon: '🎁', label: 'Christmas cheer' },
  ],
  // Numbers as printed on the public flyer.
  sponsorPhones: ['0245878603', '0550251027', '0544411364'],
  flyer: '/projects/streetmas3.jpg',
  url: 'https://klintinspiresafrica.com/#streetmas',
  shareText:
    'This Christmas, Klint Inspires Africa is taking love to the streets! Streetmas 3.0 feeds 500 street-connected children: Dec 26 Cape Coast and Dec 27 Takoradi. Support, volunteer or share:',
}

export function isStreetmasLive(now = Date.now()) {
  return now < STREETMAS.endsAt.getTime()
}

export function daysToGoLabel(cd) {
  if (cd.done) return 'Happening now'
  if (cd.days === 0) return 'Starts today'
  return `${cd.days} day${cd.days === 1 ? '' : 's'} to go`
}
