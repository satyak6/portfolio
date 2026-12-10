import { lazy, Suspense, useEffect, useState } from 'react'; import { useReducedMotion } from 'framer-motion'; import { Download } from 'lucide-react'; import { links } from '../data/config';
const Sculpture = lazy(() => import('./Sculpture'));
const webgl = () => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } };
const Fallback = () => <div className="h-full w-full grid place-items-center" aria-hidden><div className="h-48 w-48 rotate-45 rounded-3xl border border-accent/40 bg-gradient-to-br from-surface to-card shadow-[0_0_80px_-20px_#A78BFA]" /></div>;
export default function Hero() {
  const still = useReducedMotion(); const [gl, setGl] = useState(null); const [mobile, setMobile] = useState(false);
  useEffect(() => { setGl(webgl()); setMobile(innerWidth < 768); }, []);
  return <section id="home" className="relative min-h-[100svh] overflow-hidden pt-16">
    <div className="absolute inset-0 md:left-[38%] opacity-70 md:opacity-100" aria-hidden>
      {gl === false ? <Fallback /> : gl && <Suspense fallback={<Fallback />}><Sculpture mobile={mobile} still={!!still} /></Suspense>}
    </div>
    <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-bg via-bg/80 to-transparent md:via-bg/40" />
    <div className="wrap relative flex min-h-[calc(100svh-4rem)] flex-col justify-center py-16">
      <p className="font-mono text-xs tracking-[.2em] text-accent">SOFTWARE DEVELOPER PORTFOLIO</p>
      <h1 className="mt-5 max-w-2xl font-display text-[2.6rem] font-semibold leading-[1.05] tracking-tight md:text-7xl">I build software that solves real problems.</h1>
      <p className="mt-6 text-base text-hi md:text-lg">Full-Stack Development · AI Applications · Backend Engineering</p>
      <p className="mt-4 max-w-lg leading-relaxed text-sub">I build full-stack applications and AI-powered products, combining software engineering with a design-oriented approach.</p>
      <div className="mt-9 flex flex-wrap gap-3">
        <a href="#projects" className="btn bg-accent text-bg hover:bg-hi">Explore Projects</a>
        <a href={links.resume} download="SatyaKailasa_Resume.pdf" className="btn border border-line text-ink hover:border-accent"><Download size={16} />Download Resume</a>
      </div>
      <p className="mt-12 font-mono text-xs tracking-[.2em] text-mute">NIT ROURKELA · INDUSTRIAL DESIGN</p>
    </div>
  </section>;
}
