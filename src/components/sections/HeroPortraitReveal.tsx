import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { motion } from 'framer-motion';

interface HeroPortraitRevealProps {
  suitUrl: string;
  jerseyUrl: string;
  name: string;
  enableDualReveal?: boolean;
}

interface RevealPoint {
  x: number;
  y: number;
  r: number;
  life: number;
  maxLife: number;
  seed: number;
}

/**
 * Draws an image onto a 2D canvas replicating CSS `object-fit: cover` with configurable Y focus.
 */
function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  cw: number,
  ch: number,
  focusY = 0.14
) {
  const iw = img.naturalWidth || cw;
  const ih = img.naturalHeight || ch;
  const scale = Math.max(cw / iw, ch / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  const dx = (cw - dw) * 0.5;
  const dy = (ch - dh) * focusY;
  ctx.drawImage(img, dx, dy, dw, dh);
}

export function HeroPortraitReveal({
  suitUrl,
  jerseyUrl,
  name,
  enableDualReveal = true,
}: HeroPortraitRevealProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const suitImgRef = useRef<HTMLImageElement | null>(null);
  const [suitReady, setSuitReady] = useState(false);
  const [showJersey, setShowJersey] = useState(false);

  const showJerseyRef = useRef(false);
  showJerseyRef.current = showJersey;

  const pointerRef = useRef({ active: false, x: 0.5, y: 0.4, sx: 0.5, sy: 0.4 });
  const pointsRef = useRef<RevealPoint[]>([]);
  const wipeRef = useRef(0);

  useEffect(() => {
    const img = new Image();
    img.src = suitUrl;
    img.onload = () => {
      suitImgRef.current = img;
      setSuitReady(true);
    };
  }, [suitUrl]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage || !suitReady) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let lastTime = performance.now();
    let lastSpawnX = -1;
    let lastSpawnY = -1;

    const syncSize = () => {
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(200, Math.round(rect.width));
      const h = Math.max(260, Math.round(rect.height));
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { w, h };
    };

    const tick = (now: number) => {
      const dt = Math.min(48, now - lastTime);
      lastTime = now;
      const { w, h } = syncSize();

      // Smooth curtain wipe progress when toggled to full jersey mode
      const targetWipe = enableDualReveal && showJerseyRef.current ? 1 : 0;
      wipeRef.current += (targetWipe - wipeRef.current) * Math.min(1, dt * 0.012);

      // Update smoothed cursor + inertial organic droplets
      const p = pointerRef.current;
      p.sx += (p.x - p.sx) * Math.min(1, dt * 0.022);
      p.sy += (p.y - p.sy) * Math.min(1, dt * 0.022);

      if (enableDualReveal && p.active && !showJerseyRef.current) {
        const cx = p.sx * w;
        const cy = p.sy * h;
        const dist = lastSpawnX < 0 ? 99 : Math.hypot(cx - lastSpawnX, cy - lastSpawnY);
        if (dist > 6) {
          lastSpawnX = cx;
          lastSpawnY = cy;
          const baseRadius = Math.min(w, h) * 0.23;
          pointsRef.current.push({
            x: cx,
            y: cy,
            r: baseRadius + Math.min(26, dist * 0.45),
            life: 1,
            maxLife: 950,
            seed: now * 0.004,
          });
          if (pointsRef.current.length > 28) {
            pointsRef.current.shift();
          }
        }
      } else {
        lastSpawnX = -1;
        lastSpawnY = -1;
      }

      // Age droplets gracefully
      const alive: RevealPoint[] = [];
      for (const pt of pointsRef.current) {
        pt.life -= dt / pt.maxLife;
        if (pt.life > 0) alive.push(pt);
      }
      pointsRef.current = alive;

      // Render top suit portrait cleanly
      ctx.clearRect(0, 0, w, h);
      if (suitImgRef.current && wipeRef.current < 0.995) {
        ctx.save();
        ctx.globalCompositeOperation = 'source-over';
        drawCoverImage(ctx, suitImgRef.current, w, h, 0.14);

        if (enableDualReveal) {
          ctx.globalCompositeOperation = 'destination-out';

          // Curtain wipe sweep when toggled
          if (wipeRef.current > 0.005) {
            const cutY = h * (1 - wipeRef.current);
            const grad = ctx.createLinearGradient(0, Math.max(0, cutY - 60), 0, cutY + 20);
            grad.addColorStop(0, 'rgba(0,0,0,0)');
            grad.addColorStop(1, 'rgba(0,0,0,1)');
            ctx.fillStyle = grad;
            ctx.fillRect(0, Math.max(0, cutY - 60), w, h - Math.max(0, cutY - 60));
          }

          // Active organic cursor cluster (pure alpha mask, zero color cast!)
          if (p.active && !showJerseyRef.current) {
            const hx = p.sx * w;
            const hy = p.sy * h;
            const hr = Math.min(w, h) * 0.25;
            for (let k = 0; k < 3; k++) {
              const ang = now * 0.002 + k * 2.1;
              const ox = hx + Math.cos(ang) * (hr * 0.11);
              const oy = hy + Math.sin(ang * 1.3) * (hr * 0.11);
              const rad = hr * (0.92 + k * 0.06);
              const g = ctx.createRadialGradient(ox, oy, rad * 0.25, ox, oy, rad);
              g.addColorStop(0, 'rgba(0,0,0,1)');
              g.addColorStop(0.62, 'rgba(0,0,0,0.88)');
              g.addColorStop(1, 'rgba(0,0,0,0)');
              ctx.fillStyle = g;
              ctx.beginPath();
              ctx.arc(ox, oy, rad, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          // Trailing organic fluid ink droplets
          for (const pt of pointsRef.current) {
            const ease = pt.life * pt.life;
            const rad = pt.r * (0.55 + 0.45 * ease);
            const wobbleX = Math.sin(pt.seed + now * 0.003) * 6;
            const wobbleY = Math.cos(pt.seed + now * 0.0025) * 6;
            const g = ctx.createRadialGradient(
              pt.x + wobbleX,
              pt.y + wobbleY,
              rad * 0.15,
              pt.x + wobbleX,
              pt.y + wobbleY,
              rad
            );
            g.addColorStop(0, `rgba(0,0,0,${(0.92 * ease).toFixed(3)})`);
            g.addColorStop(0.58, `rgba(0,0,0,${(0.55 * ease).toFixed(3)})`);
            g.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(pt.x + wobbleX, pt.y + wobbleY, rad, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [suitReady, enableDualReveal]);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    pointerRef.current.x = Math.min(1, Math.max(0, (e.clientX - rect.left) / Math.max(1, rect.width)));
    pointerRef.current.y = Math.min(1, Math.max(0, (e.clientY - rect.top) / Math.max(1, rect.height)));
    if (!pointerRef.current.active) {
      pointerRef.current.sx = pointerRef.current.x;
      pointerRef.current.sy = pointerRef.current.y;
    }
    pointerRef.current.active = true;
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto w-full max-w-[360px] sm:max-w-[410px]"
    >
      {/* Pure frameless photo stage — zero overlaid badges or color distortion */}
      <div
        ref={stageRef}
        data-no-custom-cursor="true"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[#141414] touch-none select-none cursor-crosshair"
      >
        {/* Bottom pure Argentina 2022 #10 portrait */}
        {enableDualReveal && (
          <img
            src={jerseyUrl}
            alt={`${name} in Argentina 2022 World Cup jersey`}
            draggable={false}
            className="h-full w-full object-cover object-[50%_14%]"
          />
        )}

        {/* Fallback Suit image before Canvas first frame */}
        {!suitReady && (
          <img
            src={suitUrl}
            alt={`${name} portrait`}
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover object-[50%_14%]"
          />
        )}

        {/* Top interactive fluid-mask canvas */}
        <canvas
          ref={canvasRef}
          aria-label={`${name} interactive dual portrait`}
          className="absolute inset-0 h-full w-full block"
        />
      </div>

      {/* Quiet caption & simple toggle underneath (never on the photo) */}
      {enableDualReveal && (
        <div className="mt-3.5 flex items-center justify-between gap-3 text-xs text-neutral-400">
          <span>Slide cursor over portrait</span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowJersey(false)}
              className={`transition cursor-pointer ${
                !showJersey ? 'font-semibold text-[#F4F3EE]' : 'text-neutral-500 hover:text-neutral-300'
              }`}
            >
              Suit
            </button>
            <span className="text-neutral-700">/</span>
            <button
              type="button"
              onClick={() => setShowJersey(true)}
              className={`transition cursor-pointer ${
                showJersey ? 'font-semibold text-[#D2FF00]' : 'text-neutral-500 hover:text-neutral-300'
              }`}
            >
              Argentina #10
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
}
