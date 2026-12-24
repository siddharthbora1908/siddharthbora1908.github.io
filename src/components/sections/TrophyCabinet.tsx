import { motion } from 'framer-motion';
import { ACHIEVEMENTS } from '../../data';

export function TrophyCabinet() {
  return (
    <section id="trophies" className="bg-[#F4F3EE] py-24 text-[#111111] sm:py-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-14 flex flex-col justify-between gap-4 border-b border-[#111111]/12 pb-6 md:flex-row md:items-end">
          <div className="space-y-2">
            <div className="text-xs font-medium uppercase tracking-[0.2em] text-[#111111]/55">
              03 — Honors &amp; Leadership
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Achievements{' '}
              <span className="font-editorial italic font-normal text-[#004D98]">
                &amp; Roles
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#111111]/65">
            Football titles, NCC Alpha certification, class leadership, and first-year engineering milestones.
          </p>
        </div>

        <div className="divide-y divide-[#111111]/12 border-b border-[#111111]/12">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="grid grid-cols-1 gap-3 py-7 md:grid-cols-12 md:items-baseline md:gap-6"
            >
              <div className="flex items-baseline gap-4 md:col-span-5">
                <span className="font-telemetry text-xs text-[#111111]/45">{item.number}</span>
                <div>
                  <h3 className="font-display text-lg font-bold sm:text-xl">{item.title}</h3>
                  <div className="mt-0.5 text-xs font-medium text-[#111111]/60">{item.subtitle}</div>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#111111]/75 md:col-span-5">
                {item.detail}
              </p>

              <div className="text-xs font-semibold uppercase tracking-wider text-[#111111]/55 md:col-span-2 md:text-right">
                {item.statValue}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
