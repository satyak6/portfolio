import { motion, useReducedMotion } from 'framer-motion';
export default function Reveal({ children, className }) {
  const r = useReducedMotion();
  return <motion.div className={className} initial={r ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: .6, ease: [.2,.7,.2,1] }}>{children}</motion.div>;
}
export const Ext = ({ href, children, className = '' }) => href
  ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={className}>{children}</a>
  : <span className={className + ' opacity-50 cursor-not-allowed'} title="Link coming soon">{children}</span>;
