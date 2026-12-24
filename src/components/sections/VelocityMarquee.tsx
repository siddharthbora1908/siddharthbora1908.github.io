import { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';

const ITEMS = [
  'Siddharth Singh Bora',
  'Section K4P26BH',
  'City Champion',
  "NCC 'A' Alpha Grade",
  'Semester 1 CR',
  'FC Barcelona',
  'Lionel Messi',
  'HTML · CSS · JS · Python',
  'Khatima, Uttarakhand',
];

export function VelocityMarquee() {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 360 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 2.5], { clamp: false });
  const directionFactor = useRef(1);

  useAnimationFrame((_, delta) => {
    const safeDelta = Math.min(delta, 50);
    let moveBy = directionFactor.current * -3.5 * (safeDelta / 1000);
    const vf = velocityFactor.get();
    if (vf < 0) directionFactor.current = -1;
    else if (vf > 0) directionFactor.current = 1;

    moveBy += directionFactor.current * moveBy * Math.min(Math.abs(vf), 2.5);
    let next = baseX.get() + moveBy;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  const renderTrack = (prefix: string) => (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      {ITEMS.map((item, idx) => (
        <span key={prefix + idx} className="inline-flex items-center gap-8 whitespace-nowrap">
          <span className="text-xs font-medium uppercase tracking-[0.22em] text-neutral-400">
            {item}
          </span>
          <span className="h-1 w-1 rounded-full bg-[#D2FF00]/70" aria-hidden="true" />
        </span>
      ))}
    </div>
  );

  return (
    <div className="overflow-hidden border-y border-white/10 bg-[#121212] py-3.5 select-none">
      <motion.div style={{ x }} className="flex w-max">
        {renderTrack('a-')}
        {renderTrack('b-')}
      </motion.div>
    </div>
  );
}
