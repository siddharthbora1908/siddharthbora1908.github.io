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
  'SECTION K4P26BH',
  'STRIKER #10',
  'CITY CHAMPION',
  'NCC ALPHA GRADE',
  'SEM 1 CR',
  'FC BARCELONA',
  'LIONEL MESSI INSPIRED',
  'HTML · CSS · JS · PYTHON',
  'LEARNING REACT',
  'BORN LEADER',
  'KHATIMA, UTTARAKHAND',
];

export function VelocityMarquee() {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 360 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 3], { clamp: false });
  const directionFactor = useRef(1);

  useAnimationFrame((_, delta) => {
    const safeDelta = Math.min(delta, 50);
    let moveBy = directionFactor.current * -4.2 * (safeDelta / 1000);
    const vf = velocityFactor.get();
    if (vf < 0) directionFactor.current = -1;
    else if (vf > 0) directionFactor.current = 1;

    moveBy += directionFactor.current * moveBy * Math.min(Math.abs(vf), 3);
    let next = baseX.get() + moveBy;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  const renderTrack = (prefix: string) => (
    <div className="flex shrink-0 items-center gap-6 pr-6">
      {ITEMS.map((item, idx) => (
        <span key={prefix + idx} className="inline-flex items-center gap-6 whitespace-nowrap">
          <span className="font-display text-sm font-extrabold tracking-wider text-[#0B0E0D] sm:text-base">
            {item}
          </span>
          <span className="inline-block h-2 w-2 rounded-full bg-[#0B0E0D]" aria-hidden="true" />
        </span>
      ))}
    </div>
  );

  return (
    <div className="overflow-hidden border-y border-[#0B0E0D]/15 bg-[#D2FF00] py-3 select-none">
      <motion.div style={{ x }} className="flex w-max">
        {renderTrack('a-')}
        {renderTrack('b-')}
      </motion.div>
    </div>
  );
}
