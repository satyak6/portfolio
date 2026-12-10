import { useEffect, useState } from 'react'; import { Menu, X } from 'lucide-react'; import { AnimatePresence, motion } from 'framer-motion'; import { links } from '../data/config';
const items = [['Home','home'],['Projects','projects'],['About','about'],['Contact','contact']];
export default function Navbar() {
  const [active, setActive] = useState('home'); const [open, setOpen] = useState(false);
  useEffect(() => { const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    items.forEach(([, id]) => { const el = document.getElementById(id); el && io.observe(el); }); return () => io.disconnect(); }, []);
  const L = ({ c }) => <>{items.map(([l, id]) => <a key={id} href={'#' + id} onClick={() => setOpen(false)} aria-current={active === id ? 'page' : undefined}
    className={`${c} transition-colors ${active === id ? 'text-ink' : 'text-sub hover:text-ink'}`}>{l}{active === id && <span className="ml-1.5 inline-block h-1 w-1 rounded-full bg-accent align-middle" />}</a>)}
    <a href={links.resume} target="_blank" rel="noreferrer" className={`${c} text-accent hover:text-hi`}>Resume</a></>;
  return <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/70 backdrop-blur-md">
    <nav className="wrap flex h-16 items-center justify-between" aria-label="Main">
      <a href="#home" className="font-display text-xl font-semibold">SK<span className="text-accent">.</span></a>
      <div className="hidden gap-8 text-sm md:flex"><L c="" /></div>
      <button className="md:hidden p-2" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
    </nav>
    <AnimatePresence>{open && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-line md:hidden">
      <div className="wrap flex flex-col py-3 text-lg"><L c="py-3" /></div></motion.div>}</AnimatePresence>
  </header>;
}
