import { useState } from 'react'; import { Github, BookOpen, ChevronDown, ImageIcon, ArrowUp, Mail, Linkedin, FileText, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion'; import Reveal, { Ext } from './Reveal'; import Tilt from './Tilt'; import { projects, deepDives, skills, links } from '../data/config';
const Head = ({ t, s }) => <Reveal className="mb-12"><h2 className="h2">{t}</h2>{s && <p className="mt-4 max-w-xl text-sub">{s}</p>}</Reveal>;
const Status = ({ s }) => s && <span className="rounded-full border border-hi/40 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] text-hi">{s}</span>;

export function Projects() {
  return <section id="projects" className="wrap py-28"><Head t="Selected projects." s="A selection of software I've built and worked on." />
    <div className="grid gap-6 md:grid-cols-2">{projects.map(p =>
      <Reveal key={p.id} className={p.featured ? 'md:col-span-2' : ''}><Tilt className="h-full"><article className="group h-full overflow-hidden rounded-2xl border border-line bg-card transition duration-300 hover:border-accent/50 hover:shadow-[0_0_60px_-25px_#A78BFA]">
        <div className={`relative overflow-hidden bg-surface ${p.featured ? 'aspect-[21/9]' : 'aspect-video'}`}>
          {p.image ? <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
          : <div className="grid h-full place-items-center text-center text-mute transition duration-500 group-hover:scale-[1.03]"><div><ImageIcon className="mx-auto mb-2" size={28} /><p className="font-mono text-xs">{p.name} screenshot</p></div></div>}
        </div>
        <div className="p-6 md:p-8">
          <div className="flex items-center gap-3 font-mono text-xs text-accent">{p.n}<span className="text-mute">{p.name}</span><Status s={p.status} /></div>
          <h3 className="mt-3 font-display text-2xl font-semibold">{p.title}</h3>
          <p className="mt-3 max-w-2xl leading-relaxed text-sub">{p.desc}</p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">{p.stack.map(s => <li key={s} className="tag">{s}</li>)}</ul>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-accent hover:text-hi"><ExternalLink size={16} />Live demo</a>}
            <Ext href={p.github} className="inline-flex items-center gap-2 text-ink hover:text-accent"><Github size={16} />GitHub</Ext>
            <a href={p.caseStudy} className="inline-flex items-center gap-2 text-ink hover:text-accent"><BookOpen size={16} />Development overview</a>
          </div></div></article></Tilt></Reveal>)}</div></section>;
}

function Diagram({ nodes }) {
  return <ol className="my-6 flex flex-col items-start gap-0 font-mono text-sm" aria-label="Illustrative architecture">{nodes.map((n, i) =>
    <li key={n} className="flex flex-col items-start"><span className={`rounded-lg border px-4 py-2.5 ${i === nodes.length - 1 ? 'border-accent/60 text-hi' : 'border-line bg-surface'}`}>{n}</span>
      {i < nodes.length - 1 && <span className="ml-6 h-6 w-px bg-accent/50" aria-hidden />}</li>)}</ol>;
}
export function DeepDives() {
  const [open, setOpen] = useState('controlplane');
  return <section id="deep-dives" className="border-y border-line bg-card/40"><div className="wrap py-28"><Head t="Beyond the interface." s="A closer look at the engineering decisions behind selected projects." />
    <div className="divide-y divide-line border-y border-line">{deepDives.map(d => { const on = open === d.id;
      return <div key={d.id} id={'deep-' + d.id}>
        <button onClick={() => setOpen(on ? null : d.id)} aria-expanded={on} className="flex w-full items-center justify-between gap-4 py-6 text-left">
          <span className="flex items-center gap-3 font-display text-xl md:text-2xl font-medium">{d.name}<Status s={d.status} /></span>
          <ChevronDown className={`shrink-0 text-accent transition ${on ? 'rotate-180' : ''}`} /></button>
        <AnimatePresence initial={false}>{on && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
          <dl className="grid gap-6 pb-10 md:grid-cols-[180px_1fr]">{Object.entries(d.steps).map(([k, v], i) => <div key={k} className="contents">
            <dt className="font-mono text-xs text-accent">{i + 1}. {k}</dt>
            <dd className="max-w-2xl leading-relaxed text-sub">{v}{k === 'Architecture' && d.arch && <Diagram nodes={d.arch} />}</dd></div>)}</dl>
        </motion.div>}</AnimatePresence></div>; })}</div></div></section>;
}

export function Skills() {
  return <section className="wrap py-28"><Head t="My tech stack." />
    <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">{Object.entries(skills).map(([c, l]) =>
      <div key={c} className="bg-bg p-6"><h3 className="font-mono text-xs text-accent">{c}</h3><p className="mt-3 leading-relaxed text-ink">{l.join(', ')}</p></div>)}</div></section>;
}

export function About() {
  const Row = ({ a, b, c, d }) => <div className="border-t border-line py-5"><div className="flex flex-wrap justify-between gap-2"><h4 className="font-medium">{a}</h4><span className="font-mono text-xs text-mute">{c}</span></div><p className="mt-1 text-sub">{b}</p>{d && <p className="mt-2 text-sm text-mute">{d}</p>}</div>;
  return <section id="about" className="wrap py-28"><div className="grid gap-12 md:grid-cols-2">
    <Reveal><h2 className="h2">A little about me.</h2><p className="mt-6 max-w-md leading-relaxed text-sub">I'm an Industrial Design student at NIT Rourkela with a strong interest in software development. My background helps me approach engineering problems with both technical and design thinking.</p></Reveal>
    <Reveal><h3 className="mb-2 font-mono text-xs text-accent">Education</h3>
      <Row a="National Institute of Technology, Rourkela" b="B.Tech, Industrial Design · CGPA 7.44" c="2024–Present" />
      <h3 className="mb-2 mt-8 font-mono text-xs text-accent">Leadership</h3>
      <Row a="DesignTab Club, Secretary" b="NIT Rourkela" c="2026–Present" d="Coordinated Creo Designathon registrations, communication, and event execution for 500+ participants." />
      <Row a="Innovision, Cosmo & Nitrutsav, Event Coordinator" b="NIT Rourkela" c="2025–2026" d="Handled event planning, logistics, and on-ground coordination across 3 major college festivals with 100+ participants." /></Reveal>
  </div></section>;
}

export function Contact() {
  const L = [[Mail, 'Email', links.email && 'mailto:' + links.email], [Github, 'GitHub', links.github], [Linkedin, 'LinkedIn', links.linkedin], [FileText, 'Resume', links.resume]];
  return <section id="contact" className="border-t border-line"><div className="wrap py-32">
    <Reveal><h2 className="font-display text-5xl font-semibold tracking-tight md:text-8xl">Let's build something.</h2>
      <p className="mt-6 max-w-lg text-sub">Open to software development opportunities, collaborations and interesting projects.</p>
      <ul className="mt-10 flex flex-wrap gap-x-10 gap-y-4">{L.map(([I, t, h]) => <li key={t}><Ext href={h} className="group inline-flex items-center gap-2 text-lg"><I size={18} className="text-accent" /><span className="border-b border-transparent transition group-hover:border-accent">{t}</span></Ext></li>)}</ul></Reveal>
  </div></section>;
}

export function Footer() {
  return <footer className="border-t border-line"><div className="wrap flex items-center justify-between py-8 font-mono text-xs text-mute">
    <p>DESIGNED & DEVELOPED BY SATYA KAILASA<br />NIT ROURKELA</p>
    <a href="#home" className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 hover:border-accent hover:text-ink">Back to top<ArrowUp size={14} /></a></div></footer>;
}