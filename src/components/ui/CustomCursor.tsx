import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string>('');
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const springX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.35 });
  const springY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.35 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target instanceof Element ? e.target : null;
      const cursorTarget = target?.closest('[data-cursor-label]') as HTMLElement | null;
      if (cursorTarget) {
        setLabel(cursorTarget.dataset.cursorLabel || '');
        setHoveringInteractive(true);
        return;
      }
      setLabel('');
      setHoveringInteractive(Boolean(target?.closest('a, button, input, textarea, [role="button"]')));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
      style={{ x: springX, y: springY }}
    >
      <motion.div
        animate={{
          width: label ? 76 : hoveringInteractive ? 40 : 18,
          height: label ? 76 : hoveringInteractive ? 40 : 18,
          backgroundColor: label ? '#D2FF00' : hoveringInteractive ? 'rgba(210,255,0,0.2)' : 'rgba(245,245,240,0.9)',
          borderWidth: hoveringInteractive && !label ? 1.5 : 0,
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 26 }}
        className="flex items-center justify-center rounded-full border-[#D2FF00]"
      >
        {label ? (
          <span className="font-telemetry text-[10px] font-bold tracking-widest text-[#0B0E0D]">
            {label}
          </span>
        ) : null}
      </motion.div>
    </motion.div>
  );
}
