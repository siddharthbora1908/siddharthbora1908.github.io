import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, Send, Sparkles } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../../data';
import { MagneticButton } from '../ui/MagneticButton';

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
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      onNotify(`Copied ${PROFILE.email} to clipboard!`);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      onNotify(`Email: ${PROFILE.email}`);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');
    setSentSuccess(false);

    if (senderName.trim().length < 2) {
      setFormError('Please enter your name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 6) {
      setFormError('Please write a short message (at least 6 characters).');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName.trim()}`);
    const body = encodeURIComponent(
      `Hi Siddharth,\n\n${message.trim()}\n\n— ${senderName.trim()} (${senderEmail.trim()})`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSentSuccess(true);
    onNotify('Opening your email client addressed to Siddharth!');
  };

  return (
    <section id="contact" className="chalk-grid-bg bg-[#F5F5F0] text-[#0B0E0D]">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-6 lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#0B0E0D] px-3 py-1 font-telemetry text-xs font-bold text-[#D2FF00]">
              04 // FULL TIME · LET&apos;S TEAM UP
            </div>

            <h2 className="font-display text-4xl font-extrabold leading-[1.0] tracking-tight sm:text-5xl">
              READY TO{' '}
              <span className="font-editorial italic font-normal text-[#004D98]">
                Build, Lead
              </span>{' '}
              &amp; WIN TOGETHER.
            </h2>

            <p className="max-w-lg text-base leading-relaxed text-[#0B0E0D]/75">
              Looking for a driven BTech CSE teammate ({PROFILE.sectionCode}), hackathon group captain, or football squad match? Drop a message or copy my email below.
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#0B0E0D]/15 bg-white p-4 shadow-sm">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B0E0D] text-[#D2FF00]">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="font-telemetry text-[10px] uppercase tracking-wider text-[#0B0E0D]/55">
                    DIRECT EMAIL
                  </div>
                  <div className="truncate font-telemetry text-xs font-bold sm:text-sm">
                    {PROFILE.email}
                  </div>
                </div>
              </div>

              <MagneticButton
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B0E0D] px-3.5 py-2 text-xs font-bold text-[#D2FF00] transition hover:opacity-90 cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Email'}</span>
              </MagneticButton>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SOCIAL_LINKS.map((item) =>
                item.status === 'active' && item.href ? (
                  <a
                    key={item.id}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="group flex items-center justify-between rounded-2xl border border-[#0B0E0D]/15 bg-white p-4 transition hover:border-[#0B0E0D]"
                  >
                    <div className="min-w-0">
                      <div className="font-telemetry text-[11px] font-bold uppercase text-[#004D98]">
                        {item.label}
                      </div>
                      <div className="truncate text-xs font-semibold text-[#0B0E0D]">
                        {item.value}
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#0B0E0D]/60 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0B0E0D]" />
                  </a>
                ) : (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNotify(item.helper)}
                    className="flex items-center justify-between rounded-2xl border border-dashed border-[#0B0E0D]/25 bg-white/60 p-4 text-left transition hover:border-[#0B0E0D] cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="font-telemetry text-[11px] font-bold uppercase text-[#0B0E0D]/60">
                        {item.label}
                      </div>
                      <div className="truncate text-xs font-medium text-[#0B0E0D]/75">
                        {item.value}
                      </div>
                    </div>
                    <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#A50044]" />
                  </button>
                )
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-4 rounded-3xl border border-[#0B0E0D]/15 bg-[#0B0E0D] p-6 text-[#F5F5F0] shadow-2xl sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <div className="font-telemetry text-xs text-[#D2FF00]">SEND A PASS</div>
                  <h3 className="font-display text-xl font-bold text-white">Quick Message</h3>
                </div>
                <span className="rounded-full border border-white/15 px-2.5 py-1 font-telemetry text-[10px] text-neutral-300">
                  REPLY &lt; 24H
                </span>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="block font-telemetry text-xs text-neutral-300">
                  YOUR NAME
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Recruiter / Teammate / Peer"
                  className="w-full rounded-xl border border-white/15 bg-[#131816] px-4 py-3 text-sm text-white placeholder-neutral-500 focus:border-[#D2FF00] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="block font-telemetry text-xs text-neutral-300">
                  YOUR EMAIL
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full rounded-xl border border-white/15 bg-[#131816] px-4 py-3 text-sm text-white placeholder-neutral-500 focus:border-[#D2FF00] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-msg" className="block font-telemetry text-xs text-neutral-300">
                  MESSAGE
                </label>
                <textarea
                  id="contact-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about a project, hackathon, or football match..."
                  className="w-full resize-none rounded-xl border border-white/15 bg-[#131816] px-4 py-3 text-sm text-white placeholder-neutral-500 focus:border-[#D2FF00] focus:outline-none"
                />
              </div>

              {formError && (
                <p className="font-telemetry text-xs text-[#ff6b8b]" role="alert">
                  {formError}
                </p>
              )}
              {sentSuccess && (
                <p className="font-telemetry text-xs text-[#D2FF00]" role="status">
                  Draft opened in your mail app targeting {PROFILE.email}!
                </p>
              )}

              <div className="pt-2">
                <MagneticButton
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D2FF00] px-5 py-3.5 text-sm font-extrabold text-[#0B0E0D] transition hover:bg-[#dcff38] cursor-pointer sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </MagneticButton>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      <footer className="border-t border-white/10 bg-[#0B0E0D] px-4 py-10 text-[#F5F5F0] sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <span className="rounded-md bg-[#D2FF00] px-2 py-0.5 font-display text-xs font-extrabold text-[#0B0E0D]">
                10
              </span>
              <span className="font-display text-lg font-extrabold">{PROFILE.name.toUpperCase()}</span>
            </div>
            <p className="font-telemetry text-xs text-neutral-400">
              {PROFILE.hometown} · {PROFILE.university} ({PROFILE.sectionCode}) · Inspired by #10 Lionel Messi &amp; FC Barcelona
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {onReplayIntro && (
              <button
                type="button"
                onClick={onReplayIntro}
                className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 font-telemetry text-xs text-neutral-300 transition hover:border-[#D2FF00] hover:text-[#D2FF00] cursor-pointer"
              >
                Replay Kickoff Intro
              </button>
            )}
            <span className="font-telemetry text-xs text-neutral-500">
              © {new Date().getFullYear()} SB10
            </span>
          </div>
        </div>
      </footer>
    </section>
  );
}
