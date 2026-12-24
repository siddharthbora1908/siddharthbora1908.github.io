import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Clean minimal hairline cursor — no neon fill, no mix-blend color distortion,
 * and automatically hides over the portrait frame so skin tones stay 100% pure.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hiddenOnPortrait, setHiddenOnPortrait] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const springX = useSpring(mouseX, { stiffness: 460, damping: 34, mass: 0.3 });
  const springY = useSpring(mouseY, { stiffness: 460, damping: 34, mass: 0.3 });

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
      setHiddenOnPortrait(Boolean(target?.closest('[data-no-custom-cursor="true"]')));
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

  if (!enabled || !visible || hiddenOnPortrait) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2"
      style={{ x: springX, y: springY }}
    >
      <motion.div
        animate={{
          width: hoveringInteractive ? 32 : 16,
          height: hoveringInteractive ? 32 : 16,
          borderColor: hoveringInteractive ? 'rgba(210, 255, 0, 0.7)' : 'rgba(255, 255, 255, 0.38)',
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
        className="rounded-full border bg-transparent"
      />
    </motion.div>
  );
}
