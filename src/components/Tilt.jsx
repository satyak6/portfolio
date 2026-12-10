import { useRef } from 'react';
import { motion, useSpring, useTransform, useReducedMotion } from 'framer-motion';

export default function Tilt({ children, className = '', max = 6 }) {
  const still = useReducedMotion(); const ref = useRef(null);
  const x = useSpring(0, { stiffness: 200, damping: 22 }), y = useSpring(0, { stiffness: 200, damping: 22 });
  const rotY = useTransform(x, [-.5, .5], [-max, max]), rotX = useTransform(y, [-.5, .5], [max, -max]);
  const move = e => { if (still || e.pointerType !== 'mouse') return; const r = ref.current.getBoundingClientRect(); x.set((e.clientX - r.left) / r.width - .5); y.set((e.clientY - r.top) / r.height - .5); };
  const leave = () => { x.set(0); y.set(0); };
  return <div className={className} style={{ perspective: 1000 }}>
    <motion.div ref={ref} onPointerMove={move} onPointerLeave={leave} style={{ rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' }} className="h-full will-change-transform">{children}</motion.div></div>;
}