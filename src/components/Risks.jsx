import { useLayoutEffect, useRef } from 'react';
import { gsap, NO_REDUCE } from '../motion.js';
import { T, useLang } from '../lang.jsx';
import { Words, Wave } from '../ui.jsx';

// La necesidad del comprador -> lo que valora -> transición a la propuesta comercial.
const SIGNS = [
  ['Calidad del producto', 'Product quality'],
  ['Disponibilidad comercial', 'Commercial availability'],
  ['Continuidad del abastecimiento', 'Supply continuity'],
];

export default function Risks() {
  const r = useRef();
  const { l } = useLang();
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(r);
    mm.add(NO_REDUCE, () => {
      gsap.fromTo('.rk-rule', { scaleX: 0, transformOrigin: 'left' }, { scaleX: 1, duration: 1.1, ease: 'power3.inOut', scrollTrigger: { trigger: '.rk-ans', start: 'top 85%', once: true } });
      gsap.from('.rk-close > *', { y: 26, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: '.rk-close', start: 'top 88%', once: true } });
      gsap.fromTo('.rk-photo', { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.2, ease: 'power3.inOut', scrollTrigger: { trigger: '.rk-photo', start: 'top 85%', once: true } });
      gsap.fromTo('.rk-photo img', { scale: 1.22 }, { scale: 1.04, duration: 1.8, ease: 'power2.out', scrollTrigger: { trigger: '.rk-photo', start: 'top 85%', once: true } });
      gsap.to('.rk-photo img', { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.rk-photo', start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    return () => mm.revert();
  }, []);
  return (
    <section id="compradores" className="sec-dark rk" ref={r}>
      <div className="sec-reveal">
      <div className="wrap rk-grid">
        <div className="rk-col">
          <div className="rk-head">
            <h2><Words
              es="Un abastecimiento confiable comienza con el proveedor adecuado."
              en="A reliable supply starts with the right supplier." /></h2>
          </div>
          <div className="rk-ans">
            <i className="rk-rule" aria-hidden="true" />
            <p className="intro rv">
              <T es="La disponibilidad, la calidad del producto y el cumplimiento de las condiciones comerciales son factores fundamentales para la continuidad de sus operaciones."
                 en="Availability, product quality and compliance with commercial terms are essential to keep your operations running without interruption." />
            </p>
            <p className="intro rv rk-bridge">
              <T es="Su negocio necesita un proveedor que comprenda sus requerimientos." en="Your business needs a supplier who understands your requirements." />
            </p>
            <ul className="rk-tags rv">
              {SIGNS.map(([es, en]) => (
                <li key={es}>
                  <i className="b" aria-hidden="true" />
                  <span><T es={es} en={en} /></span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <figure className="rk-photo frm" aria-hidden={false}>
          <img src="/img/risks-shrimp.webp" alt={l === 'en' ? 'Ecuadorian shrimp, selected and prepared for commercialization' : 'Camarón ecuatoriano seleccionado y preparado para su comercialización'} width="1000" height="1333" loading="lazy" decoding="async" />
          <i className="tl" aria-hidden="true" /><i className="br" aria-hidden="true" />
        </figure>
      </div>
      <div className="wrap rk-close">
        <p><T es="Esto es lo que le ofrecemos." en="Here's what we offer." /></p>
        <a className="btn btn-line" href="#nosotros"><T es="Conozca nuestra propuesta" en="See our proposal" /></a>
      </div>
      </div>
      <Wave fill="var(--ink-deep)" pos="bottom" />
    </section>
  );
}
