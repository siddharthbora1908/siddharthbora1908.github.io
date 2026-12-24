import { useRef, useState, type PointerEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Sparkles, Trophy } from 'lucide-react';

interface HeroPortraitRevealProps {
  suitUrl: string;
  jerseyUrl: string;
  name: string;
  sectionCode: string;
  enableDualReveal?: boolean;
}

export function HeroPortraitReveal({
  suitUrl,
  jerseyUrl,
  name,
  sectionCode,
  enableDualReveal = true,
}: HeroPortraitRevealProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);
  const [lockedJersey, setLockedJersey] = useState(false);
  const [lensPos, setLensPos] = useState({ x: 50, y: 42 });

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const smoothX = useSpring(pointerX, { stiffness: 200, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 200, damping: 24 });
  const rotateY = useTransform(smoothX, [0, 1], [-7, 7]);
  const rotateX = useTransform(smoothY, [0, 1], [7, -7]);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / Math.max(1, rect.width)));
    const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / Math.max(1, rect.height)));
    pointerX.set(px);
    pointerY.set(py);
    setLensPos({ x: px * 100, y: py * 100 });
    setHovering(true);
  };

  const handlePointerLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
    setHovering(false);
  };

  const showMaskReveal = enableDualReveal && hovering && !lockedJersey;
  const maskGradient = showMaskReveal
    ? `radial-gradient(circle 125px at ${lensPos.x}% ${lensPos.y}%, transparent 0%, transparent 66%, rgba(0,0,0,0.45) 84%, black 100%)`
    : undefined;

  return (
    <div style={{ perspective: 1100 }}>
      <motion.div
        ref={frameRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        data-cursor-label={enableDualReveal ? (lockedJersey ? 'SUIT' : 'ARG #10') : undefined}
        className="group relative mx-auto max-w-md overflow-hidden rounded-[28px] border border-white/15 bg-[#131816] p-4 shadow-2xl select-none"
      >
        {/* Blaugrana + Albiceleste + Pitch Lime Identity Bar */}
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-5 rounded-full bg-[#004D98]" />
            <span className="h-2.5 w-5 rounded-full bg-[#A50044]" />
            <span className="h-2.5 w-5 rounded-full bg-[#38BDF8]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#D2FF00]" />
          </div>
          <span className="font-telemetry text-[11px] uppercase tracking-wider text-neutral-300">
            {lockedJersey || hovering ? 'ARGENTINA #10 · 2022' : `COAT & PANT · ${sectionCode}`}
          </span>
        </div>

        {/* Dual-Layer Portrait Stage */}
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0B0E0D] touch-none">
          {/* Underneath Layer: Argentina 2022 World Cup #10 Stadium Jersey */}
          {enableDualReveal && (
            <img
              src={jerseyUrl}
              alt={`${name} in Argentina 2022 World Cup jersey`}
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          )}

          {/* Top Layer: Executive Coat-Pant Portrait (masked dynamically on cursor slide) */}
          <img
            src={suitUrl}
            alt={`${name} executive suit portrait`}
            draggable={false}
            style={{
              opacity: enableDualReveal && lockedJersey ? 0 : 1,
              WebkitMaskImage: maskGradient,
              maskImage: maskGradient,
              transition: showMaskReveal ? 'opacity 220ms ease' : 'opacity 320ms ease',
            }}
            className="relative z-10 h-full w-full object-cover object-top"
          />

          {/* Subtle Glowing Cursor Lens Ring */}
          {showMaskReveal && (
            <div
              aria-hidden="true"
              style={{
                left: `${lensPos.x}%`,
                top: `${lensPos.y}%`,
              }}
              className="pointer-events-none absolute z-20 h-[230px] w-[230px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#38BDF8]/70 shadow-[0_0_32px_rgba(56,189,248,0.45),inset_0_0_24px_rgba(210,255,0,0.2)]"
            />
          )}

          {/* Top Hint Pill */}
          {enableDualReveal && (
            <div className="pointer-events-none absolute left-3 top-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0B0E0D]/75 px-2.5 py-1 font-telemetry text-[10px] text-[#D2FF00] backdrop-blur">
              <Sparkles className="h-3 w-3" />
              <span>{lockedJersey ? '2022 CHAMPIONS KIT' : 'SLIDE CURSOR TO REVEAL #10'}</span>
            </div>
          )}

          {/* Bottom Gradient + Player Telemetry + Mode Toggle */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-32 bg-gradient-to-t from-[#0B0E0D] via-[#0B0E0D]/70 to-transparent" />

          <div className="absolute inset-x-3 bottom-3 z-30 flex items-end justify-between gap-2">
            <div>
              <div className="inline-flex items-center gap-1 rounded-md bg-[#D2FF00] px-2 py-0.5 font-telemetry text-[10px] font-bold text-[#0B0E0D]">
                <Trophy className="h-3 w-3" />
                CITY CHAMPION · NCC ALPHA
              </div>
              <div className="mt-1 font-display text-lg font-extrabold text-white">
                {name}
              </div>
            </div>

            {enableDualReveal && (
              <button
                type="button"
                onClick={() => setLockedJersey((v) => !v)}
                className="rounded-xl border border-white/20 bg-[#0B0E0D]/85 px-3 py-1.5 font-telemetry text-[11px] font-semibold text-[#F5F5F0] backdrop-blur transition hover:border-[#D2FF00] hover:text-[#D2FF00] cursor-pointer"
              >
                {lockedJersey ? 'Show Suit' : 'Lock #10 Kit'}
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
