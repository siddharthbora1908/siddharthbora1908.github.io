import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Compass, MessageSquare, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { PORTFOLIO_FEATURES } from '../../config/features';
import { PROFILE } from '../../data';

type NarrativeTab = 'code' | 'pitch';

interface PitchNode {
  id: string;
  label: string;
  x: number;
  y: number;
  title: string;
  tag: string;
  description: string;
}

const PITCH_NODES: PitchNode[] = [
  {
    id: 'st',
    label: '10',
    x: 50,
    y: 22,
    title: 'Striker #10 — City Champion',
    tag: 'ON THE PITCH',
    description:
      'City Champion striker across school and college football squads. Calm in front of goal, sharp spatial awareness, and modeled on Lionel Messi’s playmaking vision.',
  },
  {
    id: 'cam',
    label: 'CR',
    x: 50,
    y: 48,
    title: 'Sem 1 Class Representative & Born Leader',
    tag: 'LEADERSHIP',
    description:
      'Served as Semester 1 Class Representative (CR) & Group P:24 Lead — aligning peers, organizing school sports/events, and keeping every team focused.',
  },
  {
    id: 'lw',
    label: 'NCC',
    x: 22,
    y: 56,
    title: "NCC 'A' Certificate — Alpha Grade",
    tag: 'DISCIPLINE',
    description:
      "Awarded Alpha Grade in NCC 'A' Certificate training — building composure, drill discipline, and clear communication across diverse groups.",
  },
  {
    id: 'cm',
    label: 'DEV',
    x: 78,
    y: 56,
    title: 'HTML · CSS · JS · Python (+ React Next)',
    tag: 'TECH STACK',
    description:
      'BTech CSE (Sec K4P26BH) builder shipping web portals, Hybrid AI apps, and Python vision tools — learning React over the upcoming months.',
  },
];

export function AboutPitchSplit() {
  const [tab, setTab] = useState<NarrativeTab>('code');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('st');

  const activeNode = PITCH_NODES.find((n) => n.id === selectedNodeId) ?? PITCH_NODES[0];

  return (
    <section
      id="about"
      className="chalk-grid-bg relative overflow-hidden bg-[#F5F5F0] py-20 text-[#0B0E0D] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Eyebrow */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#0B0E0D]/15 pb-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-md bg-[#0B0E0D] px-2.5 py-1 font-telemetry text-xs font-bold text-[#D2FF00]">
              01 // DUAL IDENTITY
            </span>
            <span className="font-telemetry text-xs uppercase tracking-widest text-[#0B0E0D]/65">
              {PROFILE.hometown.toUpperCase()} · LPU SEC {PROFILE.sectionCode}
            </span>
          </div>

          <div className="inline-flex rounded-full border border-[#0B0E0D]/15 bg-white p-1 shadow-sm">
            {(['code', 'pitch'] as const).map((key) => {
              const active = tab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTab(key)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-bold transition cursor-pointer ${
                    active ? 'text-[#D2FF00]' : 'text-[#0B0E0D]/70 hover:text-[#0B0E0D]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="about-mode-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#0B0E0D]"
                    />
                  )}
                  <span className="relative z-10">
                    {key === 'code' ? 'In Code & Leadership' : 'On The Pitch (#10)'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Split */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="space-y-6 lg:col-span-6"
          >
            <AnimatePresence mode="wait">
              {tab === 'code' ? (
                <motion.div
                  key="tab-code"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-5"
                >
                  <h2 className="font-display text-3xl font-extrabold leading-[1.04] tracking-tight sm:text-5xl">
                    SECTION {PROFILE.sectionCode}.{' '}
                    <span className="font-editorial italic font-normal text-[#004D98]">
                      Born Leader
                    </span>{' '}
                    ON EVERY BUILD.
                  </h2>
                  <p className="text-base leading-relaxed text-[#0B0E0D]/80 sm:text-lg">
                    I’m <strong>{PROFILE.name}</strong>, a {PROFILE.age}-year-old BTech CSE freshman
                    from <strong>{PROFILE.hometown}</strong> in section{' '}
                    <strong>{PROFILE.sectionCode}</strong> at <strong>{PROFILE.university}</strong>.
                    I build with <strong>HTML, CSS, JavaScript, and Python</strong>, and I’m gearing
                    up to learn <strong>React</strong> over the upcoming months.
                  </p>
                  <p className="text-base leading-relaxed text-[#0B0E0D]/75">
                    As <strong>Semester 1 Class Representative (CR)</strong> and an{' '}
                    <strong>NCC &apos;A&apos; Certificate (Alpha Grade)</strong> holder, my core edge
                    is leading and managing any group with crystal-clear communication.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="tab-pitch"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-5"
                >
                  <h2 className="font-display text-3xl font-extrabold leading-[1.04] tracking-tight sm:text-5xl">
                    STRIKER INSTINCT.{' '}
                    <span className="font-editorial italic font-normal text-[#A50044]">
                      Messi &amp; Barça
                    </span>{' '}
                    DNA.
                  </h2>
                  <p className="text-base leading-relaxed text-[#0B0E0D]/80 sm:text-lg">
                    Football taught me leadership in real time. As a{' '}
                    <strong>City Champion Striker</strong> across school and college tournaments —
                    and an active organizer of school sports and campus activities — I thrive when
                    pressure peaks.
                  </p>
                  <p className="text-base leading-relaxed text-[#0B0E0D]/75">
                    Inspired by <strong>Lionel Messi</strong> and <strong>FC Barcelona</strong>, I
                    bring tiki-taka clarity into software projects: quick communication, smart passes,
                    and decisive finishing.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Trait Highlights */}
            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#0B0E0D]/12 bg-white p-4 shadow-sm">
                <Users className="mb-2 h-5 w-5 text-[#004D98]" />
                <div className="font-display text-sm font-bold">Sem 1 CR &amp; Born Leader</div>
                <div className="mt-0.5 text-xs text-[#0B0E0D]/65">
                  Organizes &amp; guides any group cleanly
                </div>
              </div>
              <div className="rounded-2xl border border-[#0B0E0D]/12 bg-white p-4 shadow-sm">
                <Award className="mb-2 h-5 w-5 text-[#A50044]" />
                <div className="font-display text-sm font-bold">NCC &apos;A&apos; · Alpha Grade</div>
                <div className="mt-0.5 text-xs text-[#0B0E0D]/65">
                  Top grade discipline &amp; event coordination
                </div>
              </div>
              <div className="rounded-2xl border border-[#0B0E0D]/12 bg-white p-4 shadow-sm">
                <MessageSquare className="mb-2 h-5 w-5 text-[#004D98]" />
                <div className="font-display text-sm font-bold">Clear Communicator</div>
                <div className="mt-0.5 text-xs text-[#0B0E0D]/65">
                  Connects smoothly with every teammate
                </div>
              </div>
              <div className="rounded-2xl border border-[#0B0E0D]/12 bg-white p-4 shadow-sm">
                <ShieldCheck className="mb-2 h-5 w-5 text-[#0B0E0D]" />
                <div className="font-display text-sm font-bold">City Champion Striker</div>
                <div className="mt-0.5 text-xs text-[#0B0E0D]/65">
                  School &amp; College Football Squads
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive Tactical Pitch Board */}
          {PORTFOLIO_FEATURES.enableTacticalPitchBoard && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <div className="overflow-hidden rounded-3xl border border-[#0B0E0D]/15 bg-[#0B0E0D] p-5 text-[#F5F5F0] shadow-2xl">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Compass className="h-4 w-4 text-[#D2FF00]" />
                    <span className="font-telemetry text-xs font-semibold uppercase tracking-wider text-[#D2FF00]">
                      TACTICAL BOARD // CLICK A NODE
                    </span>
                  </div>
                  <span className="font-telemetry text-[11px] text-neutral-400">
                    4-3-3 PLAYMAKER
                  </span>
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#101814]">
                  <svg viewBox="0 0 400 250" className="h-full w-full" aria-hidden="true">
                    <rect
                      x="14"
                      y="14"
                      width="372"
                      height="222"
                      rx="8"
                      stroke="rgba(210,255,0,0.22)"
                      strokeWidth="1.5"
                      fill="none"
                    />
                    <line
                      x1="14"
                      y1="125"
                      x2="386"
                      y2="125"
                      stroke="rgba(210,255,0,0.18)"
                      strokeWidth="1.2"
                    />
                    <circle
                      cx="200"
                      cy="125"
                      r="36"
                      stroke="rgba(210,255,0,0.22)"
                      strokeWidth="1.2"
                      fill="none"
                    />
                    <rect
                      x="120"
                      y="14"
                      width="160"
                      height="48"
                      stroke="rgba(210,255,0,0.22)"
                      strokeWidth="1.2"
                      fill="none"
                    />
                    <rect
                      x="155"
                      y="14"
                      width="90"
                      height="20"
                      stroke="rgba(210,255,0,0.18)"
                      strokeWidth="1.2"
                      fill="none"
                    />
                    <path
                      d="M88 140 L200 120 L312 140 M200 120 L200 55"
                      stroke="rgba(56,189,248,0.35)"
                      strokeWidth="1.5"
                      strokeDasharray="5 5"
                      fill="none"
                    />
                  </svg>

                  {PITCH_NODES.map((node) => {
                    const isSelected = node.id === activeNode.id;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setSelectedNodeId(node.id)}
                        style={{ left: `${node.x}%`, top: `${node.y}%` }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full font-telemetry text-xs font-extrabold transition-all cursor-pointer ${
                          isSelected
                            ? 'scale-[1.15] bg-[#D2FF00] text-[#0B0E0D] shadow-[0_0_24px_rgba(210,255,0,0.6)] ring-4 ring-[#D2FF00]/25'
                            : 'border border-white/25 bg-[#0B0E0D]/90 text-[#F5F5F0] hover:border-[#D2FF00] hover:text-[#D2FF00]'
                        }`}
                      >
                        {node.label}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeNode.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="mt-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-telemetry text-[11px] font-semibold text-[#38BDF8]">
                        <Sparkles className="h-3.5 w-3.5" />
                        {activeNode.tag}
                      </span>
                      <span className="font-telemetry text-[11px] text-neutral-400">
                        NODE #{activeNode.label}
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-lg font-bold text-white">
                      {activeNode.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-neutral-300">
                      {activeNode.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
