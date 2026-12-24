import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROFILE } from '../../data';

type NarrativeTab = 'code' | 'pitch';

const PROFILE_ROWS = [
  { label: 'Program', value: `${PROFILE.degree} · Section ${PROFILE.sectionCode}` },
  { label: 'University', value: PROFILE.university },
  { label: 'Schooling', value: PROFILE.school },
  { label: 'Languages', value: 'HTML, CSS, JavaScript, Python (Learning React next)' },
  { label: 'Leadership', value: "Sem 1 Class Representative (CR) · NCC 'A' Alpha Grade" },
  { label: 'Football', value: 'City Champion Striker · School & College Squads' },
  { label: 'Inspiration', value: 'Lionel Messi & FC Barcelona' },
];

export function AboutPitchSplit() {
  const [tab, setTab] = useState<NarrativeTab>('code');

  return (
    <section
      id="about"
      className="bg-[#F4F3EE] py-24 text-[#111111] sm:py-36"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top Row */}
        <div className="mb-14 flex flex-wrap items-center justify-between gap-4 border-b border-[#111111]/12 pb-5">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#111111]/60">
            01 — About
          </span>

          <div className="flex items-center gap-5 text-xs font-semibold">
            {(['code', 'pitch'] as const).map((key) => {
              const active = tab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTab(key)}
                  className={`relative pb-1 transition cursor-pointer ${
                    active ? 'text-[#111111]' : 'text-[#111111]/45 hover:text-[#111111]'
                  }`}
                >
                  {key === 'code' ? 'Code & Leadership' : 'On The Pitch'}
                  {active && (
                    <motion.span
                      layoutId="about-tab-line"
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#111111]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Editorial Story */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="space-y-6 lg:col-span-6"
          >
            <AnimatePresence mode="wait">
              {tab === 'code' ? (
                <motion.div
                  key="about-code"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-5"
                >
                  <h2 className="font-display text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
                    Built on clarity,{' '}
                    <span className="font-editorial italic font-normal text-[#004D98]">
                      leadership
                    </span>{' '}
                    and steady craft.
                  </h2>
                  <p className="text-base leading-relaxed text-[#111111]/80 sm:text-lg">
                    I’m <strong>{PROFILE.name}</strong>, a 19-year-old BTech CSE student from{' '}
                    <strong>{PROFILE.hometown}</strong>, currently in section{' '}
                    <strong>{PROFILE.sectionCode}</strong> at {PROFILE.university}. I build with{' '}
                    <strong>HTML, CSS, JavaScript, and Python</strong>, and I’m preparing to learn{' '}
                    <strong>React</strong> over the coming months.
                  </p>
                  <p className="text-base leading-relaxed text-[#111111]/70">
                    Serving as Semester 1 Class Representative (CR), earning an NCC &apos;A&apos;
                    Certificate with Alpha Grade, and organizing activities throughout school taught
                    me how to communicate clearly and guide any group calmly from idea to finish.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="about-pitch"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-5"
                >
                  <h2 className="font-display text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
                    Striker mentality,{' '}
                    <span className="font-editorial italic font-normal text-[#A50044]">
                      Messi &amp; Barça
                    </span>{' '}
                    vision.
                  </h2>
                  <p className="text-base leading-relaxed text-[#111111]/80 sm:text-lg">
                    Before coding, football shaped how I work in teams. Playing as a Striker for my
                    school and college squads — and winning a City Championship — showed me that
                    timing, awareness, and trust decide big moments.
                  </p>
                  <p className="text-base leading-relaxed text-[#111111]/70">
                    Following Lionel Messi and FC Barcelona keeps my mindset simple: stay composed
                    under pressure, create space for teammates, and finish cleanly.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Clean Typographic Profile Index (Zero fake progress bars) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <dl className="divide-y divide-[#111111]/12 border-y border-[#111111]/12">
              {PROFILE_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4"
                >
                  <dt className="text-xs font-medium uppercase tracking-wider text-[#111111]/55 sm:col-span-4">
                    {row.label}
                  </dt>
                  <dd className="text-sm font-medium text-[#111111] sm:col-span-8">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
