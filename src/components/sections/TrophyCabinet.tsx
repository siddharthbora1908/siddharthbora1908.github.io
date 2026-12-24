import { motion } from 'framer-motion';
import { Award, Zap } from 'lucide-react';
import { PORTFOLIO_FEATURES } from '../../config/features';
import { ACHIEVEMENTS, SKILLS } from '../../data';
import { TerminalWidget } from './TerminalWidget';

export function TrophyCabinet() {
  return (
    <section id="trophies" className="relative border-t border-white/10 bg-[#0B0E0D] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-3 py-1 font-telemetry text-xs font-semibold text-[#38BDF8]">
              <Award className="h-3.5 w-3.5" />
              03 // TROPHY CABINET &amp; TELEMETRY
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              HONORS,{' '}
              <span className="font-editorial italic font-normal text-[#D2FF00]">
                Skill Stack
              </span>{' '}
              &amp; CLI
            </h2>
          </div>
          <p className="max-w-md text-sm text-neutral-400">
            Football honors, NCC Alpha certification, Semester 1 CR leadership, school event coordination, and an honest first-year programming stack.
          </p>
        </div>

        {/* Achievement Bento Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="flex flex-col justify-between rounded-3xl border border-white/12 bg-[#131816] p-6 transition hover:border-[#D2FF00]/50"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-telemetry text-xs font-bold text-[#D2FF00]">
                    {item.number} // {item.category.toUpperCase()}
                  </span>
                  <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-telemetry text-[10px] text-neutral-300">
                    {item.statValue}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-extrabold text-white">
                  {item.title}
                </h3>
                <div className="mt-1 text-xs font-semibold text-[#38BDF8]">{item.subtitle}</div>
                <p className="mt-3 text-sm leading-relaxed text-neutral-300">{item.detail}</p>
              </div>
              <div className="mt-5 border-t border-white/10 pt-3 font-telemetry text-[11px] uppercase tracking-wider text-neutral-400">
                {item.statLabel}: <span className="text-white">{item.statValue}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Skill Progression + Interactive Terminal */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className={`rounded-3xl border border-white/12 bg-[#131816] p-6 ${
              PORTFOLIO_FEATURES.enableInteractiveTerminal ? 'lg:col-span-6' : 'lg:col-span-12'
            }`}
          >
            <div className="mb-5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-[#D2FF00]" />
                <h3 className="font-display text-lg font-bold text-white">
                  Skills &amp; Growth Trajectory
                </h3>
              </div>
              <span className="font-telemetry text-[11px] text-neutral-400">YR 01 HONEST STACK</span>
            </div>

            <div className="space-y-4">
              {SKILLS.map((skill, idx) => (
                <div key={skill.name} className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-white">{skill.name}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 font-telemetry text-[10px] font-bold ${
                        skill.status === 'Learning Next'
                          ? 'bg-[#38BDF8]/15 text-[#38BDF8]'
                          : skill.status === 'Strength'
                          ? 'bg-[#D2FF00]/15 text-[#D2FF00]'
                          : 'bg-white/10 text-neutral-200'
                      }`}
                    >
                      {skill.status}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.85, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full"
                      style={{
                        background:
                          skill.status === 'Learning Next'
                            ? '#38BDF8'
                            : skill.status === 'Strength'
                            ? '#D2FF00'
                            : 'linear-gradient(90deg, #004D98, #38BDF8, #D2FF00)',
                      }}
                    />
                  </div>
                  <p className="text-xs text-neutral-400">{skill.note}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {PORTFOLIO_FEATURES.enableInteractiveTerminal && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <TerminalWidget />
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
