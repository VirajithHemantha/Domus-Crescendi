import { EVENT } from './event';

export const PREFIXES = [
  'Rev. Fr.',
  'Rev. Sr.',
  'Rev. Bro.',
  'Dr.',
  'Mr.',
  'Mrs.',
  'Miss',
  'Mr. & Mrs.',
  'Family',
  'Dear',
] as const;
export type Prefix = (typeof PREFIXES)[number];

const tidy = (s: string) => s.trim().replace(/\s+/g, ' ');

/**
 * Combine prefix + name into the name shown on the invitation.
 * "Dear" is a greeting style, not a title, so it never becomes part of the name
 * (the greeting below adds "Dear" itself — no "Dear Dear …").
 */
export function displayNameFor(prefix: Prefix, name: string): string {
  const n = tidy(name);
  if (!n) return '';
  if (prefix === 'Dear') return n;
  if (prefix === 'Family') return `${n} and Family`;
  return `${prefix} ${n}`;
}

export function greetingFor(displayName: string): string {
  return `Dear ${displayName},`;
}

/** Personalised invitation URL — uses the site's existing ?guest= structure. */
export function inviteLinkFor(displayName: string, baseUrl: string): string {
  const base = baseUrl.replace(/\/+$/, '');
  return `${base}/?guest=${encodeURIComponent(displayName)}`;
}

export function inviteMessageFor(displayName: string, link: string): string {
  return `${greetingFor(displayName)}

${EVENT.hosts} of ${EVENT.college} request the honour of your presence at our ${EVENT.kind} “${EVENT.title.toUpperCase()}”.

📅 ${EVENT.weekday}, ${EVENT.dateLong}
🕒 From 3.00 p.m. onwards (kindly be seated by ${EVENT.seatedBy})
📍 ${EVENT.venue}, ${EVENT.venueTown}

✨ Chief Guest: ${EVENT.chiefGuest.name}, ${EVENT.chiefGuest.title}
✨ Guest of Honour: ${EVENT.guestOfHonour.name}

Please view your personal invitation and all the event details through the link below 🌐:

${link}

Your presence would be a great honour and an encouragement to our students.

With warm regards,
${EVENT.hosts}
${EVENT.college}`;
}
