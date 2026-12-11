import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { links } from '../data/config';

export default function PhotoCard({ src = links.photo }) {
  const still = useReducedMotion();
  const [broken, setBroken] = useState(!src);
  const area = useRef(null);
  const mx = useMotionValue(.5), my = useMotionValue(.5);
  const sx = useSpring(mx, { stiffness: 140, damping: 18 }), sy = useSpring(my, { stiffness: 140, damping: 18 });
  const rotY = useTransform(sx, [0, 1], [-18, 18]);
  const rotX = useTransform(sy, [0, 1], [14, -14]);
  const glare = useTransform([sx, sy], ([x, y]) => `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,.25), transparent 55%)`);
  const move = e => {
    if (still || e.pointerType === 'touch' || !area.current) return;
    const r = area.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width); my.set((e.clientY - r.top) / r.height);
  };
  const leave = () => { mx.set(.5); my.set(.5); };
  const z = n => ({ transform: `translateZ(${n}px)` });

  return <div ref={area} onPointerMove={move} onPointerLeave={leave} className="absolute inset-0 z-10 grid place-items-center" style={{ perspective: 1100 }}>
    <motion.div animate={still ? undefined : { y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
      <motion.div style={{ rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' }} className="relative h-72 w-56 sm:h-80 sm:w-60 md:h-[22rem] md:w-72">
        <div className="absolute inset-3 rounded-3xl bg-accent/40 blur-2xl" style={z(-60)} aria-hidden />
        <div className="absolute inset-0 overflow-hidden rounded-3xl border border-accent/40 bg-card shadow-[0_30px_80px_-30px_#A78BFA]">
          {broken
            ? <div className="grid h-full w-full place-items-center bg-gradient-to-br from-surface to-card text-center">
                <div><p className="font-display text-7xl font-semibold text-hi">SK<span className="text-accent">.</span></p>
                  {import.meta.env.DEV && <p className="mt-3 px-4 font-mono text-[10px] text-mute">Photo not found – check src/assets/profile.webp</p>}</div></div>
            : <img src={src} alt="Satya Kailasa" onError={() => setBroken(true)} className="h-full w-full object-cover object-top" draggable={false} />}
          <motion.div className="pointer-events-none absolute inset-0" style={{ background: glare }} aria-hidden />
          <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10" aria-hidden />
        </div>
        <span className="tag absolute -left-6 bottom-12 bg-bg/80 text-hi backdrop-blur" style={z(70)}>NIT Rourkela</span>
        <span className="tag absolute -right-5 top-10 bg-bg/80 text-hi backdrop-blur" style={z(95)}>{'</>'} Full-Stack</span>
        <span className="tag absolute -right-3 bottom-4 bg-bg/80 text-hi backdrop-blur" style={z(50)}>AI Apps</span>
      </motion.div>
    </motion.div>
  </div>;
}