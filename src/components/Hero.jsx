import { lazy, Suspense, useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Download } from 'lucide-react';
import { links } from '../data/config';
import PhotoCard from './PhotoCard';
import profilePhoto from 'src/assets/profile.webp';

const Sculpture = lazy(() => import('./Sculpture'));

const webgl = () => {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
};

const Fallback = () => (
  <div className="h-full w-full grid place-items-center" aria-hidden>
    <div className="h-64 w-64 rotate-45 rounded-3xl border border-accent/40 bg-gradient-to-br from-surface to-card shadow-[0_0_80px_-20px_#A78BFA]" />
  </div>
);

export default function Hero() {
  const still = useReducedMotion();
  const [gl, setGl] = useState(null);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    setGl(webgl());
    const onResize = () => setMobile(window.innerWidth < 768);
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <section id="home" className="relative min-h-[100svh] overflow-hidden pt-16">
      <div className="wrap relative grid min-h-[calc(100svh-4rem)] items-center gap-4 py-10 md:grid-cols-[1.15fr_.85fr] md:py-16">
        <div className="relative z-10 order-2 md:order-1">
          <p className="font-mono text-xs tracking-[.2em] text-accent">SOFTWARE DEVELOPER PORTFOLIO</p>
          <h1 className="mt-5 max-w-2xl font-display text-[2.6rem] font-semibold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
            I build software that solves real problems.
          </h1>
          <p className="mt-6 text-base text-hi md:text-lg">Full-Stack Development · AI Applications · Backend Engineering</p>
          <p className="mt-4 max-w-lg leading-relaxed text-sub">
            I build full-stack applications and AI-powered products, combining software engineering with a design-oriented approach.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="btn bg-accent text-bg hover:bg-hi">Explore projects</a>
            <a href={links.resume} download="SatyaKailasa_Resume.pdf" className="btn border border-line text-ink hover:border-accent">
              <Download size={16} />Download resume
            </a>
          </div>
          <p className="mt-12 font-mono text-xs tracking-[.2em] text-mute">NIT ROURKELA · INDUSTRIAL DESIGN</p>
        </div>

        <div className="relative order-1 h-[380px] md:order-2 md:h-[600px]">
          <div className="absolute inset-0 md:-inset-x-10" aria-hidden>
            {gl === false ? (
              <Fallback />
            ) : (
              gl && (
                <Suspense fallback={<Fallback />}>
                  <Sculpture mobile={mobile} still={!!still} />
                </Suspense>
              )
            )}
          </div>
          <PhotoCard src={profilePhoto} />
        </div>
      </div>
    </section>
  );
}
