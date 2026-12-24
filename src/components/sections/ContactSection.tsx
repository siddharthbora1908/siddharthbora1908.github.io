import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../../data';

interface ContactSectionProps {
  onNotify: (msg: string) => void;
  onReplayIntro?: () => void;
}

export function ContactSection({ onNotify, onReplayIntro }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      onNotify(`Copied ${PROFILE.email}`);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify(`Email: ${PROFILE.email}`);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (senderName.trim().length < 2) {
      setFormError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 6) {
      setFormError('Please enter a brief message.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName.trim()}`);
    const body = encodeURIComponent(
      `Hi Siddharth,\n\n${message.trim()}\n\n— ${senderName.trim()} (${senderEmail.trim()})`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    onNotify('Opening your email draft...');
  };

  return (
    <section id="contact" className="bg-[#0E0E0E] text-[#F4F3EE]">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="mb-14 border-b border-white/12 pb-6">
          <div className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
            04 — Contact
          </div>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Let&apos;s{' '}
            <span className="font-editorial italic font-normal text-[#D2FF00]">
              Connect
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left: Direct Email & Clean Links */}
          <div className="space-y-8 lg:col-span-6">
            <div className="space-y-3">
              <div className="text-xs uppercase tracking-wider text-neutral-500">Direct Email</div>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-display text-xl font-bold text-[#F4F3EE] transition hover:text-[#D2FF00] sm:text-2xl"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-xs text-neutral-300 transition hover:border-white/40 hover:text-white cursor-pointer"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-[#D2FF00]" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className="divide-y divide-white/10 border-y border-white/10">
              {SOCIAL_LINKS.filter((s) => s.id !== 'email').map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between py-4 text-sm transition hover:text-[#D2FF00]"
                >
                  <span className="font-medium">{item.label}</span>
                  <span className="inline-flex items-center gap-2 text-xs text-neutral-400 group-hover:text-[#D2FF00]">
                    <span>{item.value}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Right: Clean Minimal Message Form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-5 lg:col-span-6">
            <div>
              <label htmlFor="contact-name" className="block text-xs text-neutral-400">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Your name"
                className="mt-1.5 w-full border-b border-white/20 bg-transparent py-2.5 text-sm text-white placeholder-neutral-600 focus:border-[#D2FF00] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs text-neutral-400">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="you@domain.com"
                className="mt-1.5 w-full border-b border-white/20 bg-transparent py-2.5 text-sm text-white placeholder-neutral-600 focus:border-[#D2FF00] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-msg" className="block text-xs text-neutral-400">
                Message
              </label>
              <textarea
                id="contact-msg"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write a message..."
                className="mt-1.5 w-full resize-none border-b border-white/20 bg-transparent py-2.5 text-sm text-white placeholder-neutral-600 focus:border-[#D2FF00] focus:outline-none"
              />
            </div>

            {formError && (
              <p className="text-xs text-rose-400" role="alert">
                {formError}
              </p>
            )}

            <div className="pt-2">
              <button
                type="submit"
                className="rounded-lg bg-[#D2FF00] px-6 py-2.5 text-xs font-bold text-[#0E0E0E] transition hover:opacity-90 cursor-pointer"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>

      <footer className="border-t border-white/10 px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 text-xs text-neutral-500 sm:flex-row sm:items-center">
          <span>
            {PROFILE.name} · {PROFILE.hometown} · LPU ({PROFILE.sectionCode})
          </span>
          <div className="flex items-center gap-5">
            {onReplayIntro && (
              <button
                type="button"
                onClick={onReplayIntro}
                className="transition hover:text-neutral-300 cursor-pointer"
              >
                Replay Intro
              </button>
            )}
            <span>© {new Date().getFullYear()}</span>
          </div>
        </div>
      </footer>
    </section>
  );
}
