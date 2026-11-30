import React, { useEffect, useMemo, useState } from 'react';
import { Link2, Copy, MessageSquareText, Check, ExternalLink } from 'lucide-react';
import { CollegeLogo } from './Ornaments';
import { EVENT } from '../event';
import { PREFIXES, Prefix, displayNameFor, greetingFor, inviteLinkFor, inviteMessageFor } from '../invite';

/** Clipboard API needs a secure context (https/localhost); fall back for LAN http testing. */
async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through */
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

const fieldCls =
  'w-full rounded-md border border-gold-500/25 bg-ink/70 px-4 py-3 font-sans text-base text-stone-100 placeholder-stone-500 focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400/40 transition-colors';

export default function AdminPage() {
  const [prefix, setPrefix] = useState<Prefix>('Mr.');
  const [name, setName] = useState('');
  const [generated, setGenerated] = useState<{ displayName: string; link: string; message: string } | null>(null);
  const [toast, setToast] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    document.title = 'Invitation Links — Domus Crescendi';
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  // Live preview of the name while typing (the link itself only appears after Generate).
  const previewName = useMemo(() => displayNameFor(prefix, name), [prefix, name]);
  const isStale = generated !== null && generated.displayName !== previewName;

  const generate = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!previewName) {
      setError('Please enter the guest name.');
      return;
    }
    setError('');
    const link = inviteLinkFor(previewName, window.location.origin);
    setGenerated({ displayName: previewName, link, message: inviteMessageFor(previewName, link) });
  };

  const doCopy = async (text: string, label: string) => {
    const ok = await copyText(text);
    setToast(ok ? label : 'Copy failed — please select and copy manually');
    window.setTimeout(() => setToast(''), 2200);
  };

  const canCopy = generated !== null && !isStale;

  return (
    <div className="min-h-screen bg-ink text-stone-200 px-4 py-10 sm:py-16">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <header className="text-center">
          <CollegeLogo medallion className="w-16 mx-auto" />
          <p className="mt-4 font-display text-[10px] uppercase tracking-[0.4em] text-gold-400">Admin · {EVENT.collegeShort}</p>
          <h1 className="mt-2 font-deco font-bold text-3xl sm:text-4xl text-gold-gradient">Invitation Links</h1>
          <p className="mt-2 font-serif italic text-stone-400">
            Create a personal “{EVENT.title}” invitation link and WhatsApp message for each guest.
          </p>
        </header>

        {/* Form */}
        <form onSubmit={generate} className="mt-10 rounded-lg border border-gold-500/25 bg-gradient-to-b from-velvet-900/80 to-ink p-6 sm:p-8 space-y-6">
          <div className="grid gap-5 sm:grid-cols-[180px_1fr]">
            <div className="space-y-2">
              <label htmlFor="prefix" className="font-display text-[11px] uppercase tracking-[0.25em] text-gold-200 block">
                Prefix
              </label>
              <select
                id="prefix"
                value={prefix}
                onChange={(e) => setPrefix(e.target.value as Prefix)}
                className={`${fieldCls} cursor-pointer`}
              >
                {PREFIXES.map((p) => (
                  <option key={p} value={p} className="bg-ink">
                    {p}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label htmlFor="guest" className="font-display text-[11px] uppercase tracking-[0.25em] text-gold-200 block">
                Guest Name
              </label>
              <input
                id="guest"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Sanjaya"
                autoComplete="off"
                className={fieldCls}
              />
            </div>
          </div>

          {/* Name preview */}
          <div className="rounded-md border border-gold-500/15 bg-ink/50 px-4 py-3 text-sm">
            <span className="font-display text-[10px] uppercase tracking-[0.25em] text-stone-500">Shown on invitation as</span>
            <p className="mt-1 font-cursive text-3xl text-gold-200 min-h-[2.25rem]">{previewName || <span className="text-stone-600">—</span>}</p>
          </div>

          {error && <p className="text-sm text-velvet-500 font-sans">{error}</p>}

          <button
            type="submit"
            className="w-full rounded-md bg-gold-gradient text-velvet-900 font-display text-xs sm:text-sm uppercase tracking-[0.3em] font-bold py-4 flex items-center justify-center gap-2 cursor-pointer hover:brightness-110 transition"
          >
            <Link2 className="h-4 w-4" /> Generate Link
          </button>
        </form>

        {/* Output */}
        <section className="mt-8 rounded-lg border border-gold-500/25 bg-ink/60 p-6 sm:p-8 space-y-6">
          {!generated ? (
            <p className="text-center font-serif italic text-stone-500">The link and message will appear here after you click Generate Link.</p>
          ) : (
            <>
              {isStale && (
                <p className="rounded-md border border-velvet-500/40 bg-velvet-900/40 px-4 py-2 text-sm text-stone-300">
                  The prefix or name has changed — click <strong>Generate Link</strong> again to update.
                </p>
              )}

              <div className={isStale ? 'opacity-40' : ''}>
                <p className="font-display text-[10px] uppercase tracking-[0.3em] text-gold-400">Invitation link</p>
                <div className="mt-2 flex items-center gap-2 rounded-md border border-gold-500/25 bg-black/40 px-4 py-3">
                  <code className="flex-1 break-all text-sm text-gold-100">{generated.link}</code>
                  <a
                    href={generated.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 text-gold-300 hover:text-gold-100"
                    title="Open invitation"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className={isStale ? 'opacity-40' : ''}>
                <p className="font-display text-[10px] uppercase tracking-[0.3em] text-gold-400">Message preview</p>
                <p className="mt-2 font-serif text-xl text-stone-100">{greetingFor(generated.displayName)}</p>
                <pre className="mt-3 max-h-80 overflow-auto whitespace-pre-wrap rounded-md border border-gold-500/15 bg-black/40 p-4 font-sans text-[13px] leading-relaxed text-stone-300">
                  {generated.message}
                </pre>
              </div>
            </>
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              disabled={!canCopy}
              onClick={() => generated && doCopy(generated.link, 'Link copied!')}
              className="rounded-md border border-gold-500/40 py-3 font-display text-[11px] uppercase tracking-[0.25em] text-gold-100 flex items-center justify-center gap-2 cursor-pointer hover:bg-gold-500/10 transition disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-transparent"
            >
              <Copy className="h-4 w-4" /> Copy Link Only
            </button>
            <button
              type="button"
              disabled={!canCopy}
              onClick={() => generated && doCopy(generated.message, 'Message copied!')}
              className="rounded-md bg-velvet-700 py-3 font-display text-[11px] uppercase tracking-[0.25em] text-gold-100 flex items-center justify-center gap-2 cursor-pointer hover:bg-velvet-600 transition disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-velvet-700"
            >
              <MessageSquareText className="h-4 w-4" /> Copy Full Message
            </button>
          </div>
        </section>
      </div>

      {/* Toast */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-full border border-gold-400/40 bg-velvet-900 px-5 py-2.5 text-sm text-gold-100 shadow-xl transition-all duration-300 ${
          toast ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <Check className="h-4 w-4 text-gold-300" /> {toast}
      </div>
    </div>
  );
}
