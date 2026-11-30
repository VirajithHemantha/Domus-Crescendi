// Single source of truth for the event details shown across the invitation.
export const EVENT = {
  title: 'Domus Crescendi',
  kind: 'Talent Show',
  hosts: 'The Rector, Staff and Students',
  college: 'Christ King College, Weliveriya',
  collegeShort: 'Christ King College',
  motto: 'Light to the World',
  logo: '/ckc-logo.png',
  // 19 December 2026, 3.00 p.m. Sri Lanka time (UTC+05:30)
  startsAt: new Date('2026-12-19T15:00:00+05:30'),
  weekday: 'Saturday',
  dateLong: '19th December 2026',
  dateShort: '19 . 12 . 26',
  timeLong: 'from 3.00 p.m. onwards',
  seatedBy: '2.30 p.m.',
  venue: 'Holy Cross College Auditorium',
  venueTown: 'Gampaha',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Holy+Cross+College+Gampaha',
  chiefGuest: {
    name: 'Most Rev. Dr. Wimalsiri Jayasuriya',
    title: 'Bishop of Chilaw',
    role: 'Chief Guest',
  },
  guestOfHonour: {
    name: 'Mrs. Sheila Codippily',
    role: 'Guest of Honour',
  },
  music: { src: '/Pentatonix - Hallelujah (Official Video).mp3', label: 'Hallelujah' },
} as const;

/** Optional personalised guest name, e.g. ?guest=Rev.%20Fr.%20John%20Perera */
export function getGuestName(): string {
  if (typeof window === 'undefined') return '';
  const p = new URLSearchParams(window.location.search);
  return (p.get('guest') || p.get('to') || '').trim().slice(0, 80);
}
