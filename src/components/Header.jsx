import { useEffect, useState } from 'react';
import { gsap, NO_REDUCE } from '../motion.js';
import { T, useLang } from '../lang.jsx';
const LINKS = [['compradores', 'Para compradores', 'For buyers'], ['nosotros', 'Nosotros', 'About us'], ['productos', 'Productos', 'Products'], ['empresa', 'Historia', 'History']];
// TODO: reemplazar por la URL real de la página de LinkedIn de la empresa.
const LINKEDIN_URL = '';
export default function Header() {
  const { l, setL } = useLang();
  const [open, setOpen] = useState(false);
  const [sc, setSc] = useState(false);
  const [act, setAct] = useState('');
  useEffect(() => {
    const s = () => setSc(window.scrollY > 30);
    const k = (e) => e.key === 'Escape' && setOpen(false);
    s();
    window.addEventListener('scroll', s, { passive: true });
    window.addEventListener('keydown', k);
    // Entrada suave de la barra al cargar la página (una sola vez)
    const mm = gsap.matchMedia();
    mm.add(NO_REDUCE, () => {
      gsap.from('.bar .logo', { opacity: 0, y: -10, duration: 0.7, ease: 'power3.out', delay: 0.1 });
      gsap.from('.bar nav > *', { opacity: 0, y: -8, duration: 0.6, stagger: 0.06, delay: 0.2, ease: 'power3.out' });
    });
    // enlace activo según la sección visible
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setAct(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    LINKS.concat([['contacto']]).forEach(([id]) => { const el = document.getElementById(id); el && io.observe(el); });
    return () => { window.removeEventListener('scroll', s); window.removeEventListener('keydown', k); io.disconnect(); mm.revert(); };
  }, []);
  return (
    <header className={'bar' + (sc ? ' scrolled' : '')}>
      <div className="wrap">
        <a className="logo" href="#top" aria-label="EXPOMARIFRES – Mariscos Frescos"><img src="/img/logo.png" alt="EXPOMARIFRES – Mariscos Frescos" width="99" height="80" /></a>
        <button className="burger" type="button" aria-expanded={open} aria-controls="nav" aria-label="Menú / Menu" onClick={() => setOpen(!open)}><span /></button>
        <nav id="nav" className={open ? 'open' : ''} aria-label="Principal" onClick={(e) => e.target.closest('a') && setOpen(false)}>
          {LINKS.map(([id, es, en]) => <a key={id} className={'l' + (act === id ? ' on' : '')} href={'#' + id}><T es={es} en={en} /></a>)}
          <div className="lang" role="group" aria-label="Idioma / Language">
            {['es', 'en'].map((x) => <button key={x} type="button" aria-pressed={l === x} onClick={() => setL(x)}>{x.toUpperCase()}</button>)}
          </div>
          <a className="btn btn-ghost" href={LINKEDIN_URL || '#'} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">LinkedIn</a>
          <a className="btn btn-pri" href="#contacto"><T es="Contacto" en="Contact" /></a>
        </nav>
      </div>
    </header>
  );
}
