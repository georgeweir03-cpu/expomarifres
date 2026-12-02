import { useLayoutEffect, useRef } from 'react';
import { gsap, NO_REDUCE } from '../motion.js';
import { T, useLang } from '../lang.jsx';
import { Words, Arrow } from '../ui.jsx';

// El riesgo de no tener un proveedor confiable -> la respuesta -> transición a la propuesta de valor.
const SIGNS = [
  ['Calidad inconsistente', 'Inconsistent Quality'],
  ['Disponibilidad limitada', 'Limited Availability'],
  ['Interrupciones en el abastecimiento', 'Supply Disruptions'],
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
      <div className="wrap rk-grid">
        <div className="rk-col">
          <p className="eyebrow rv"><T es="El riesgo" en="The risk" /></p>
          <div className="rk-head">
            <h2><Words
              es="¿Qué sucede cuando tu abastecimiento de productos del mar no está garantizado?"
              en="What happens when your seafood supply is not guaranteed?" /></h2>
          </div>
          <div className="rk-ans">
            <i className="rk-rule" aria-hidden="true" />
            <p className="intro rv">
              <T es="Un suministro irregular, la calidad inconsistente y la falta de disponibilidad pueden afectar las operaciones de tu negocio y la confianza de tus clientes."
                 en="Inconsistent supply, varying product quality and limited availability can disrupt your operations and affect your customers' trust." />
            </p>
            <p className="intro rv rk-bridge">
              <T es="Tu negocio merece un abastecimiento confiable." en="Your business deserves a reliable supply." />
            </p>
            <ul className="rk-tags rv">
              {SIGNS.map(([es, en], n) => (
                <li key={es}>
                  <i className="n" aria-hidden="true">{String(n + 1).padStart(2, '0')}</i>
                  <span><T es={es} en={en} /></span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <figure className="rk-photo frm" aria-hidden={false}>
          <img src="/img/riesgo.webp" alt={l === 'en' ? 'Shrimp fresh on ice, ready for processing' : 'Camarón fresco sobre hielo, listo para su proceso'} width="1000" height="1333" loading="lazy" decoding="async" />
          <i className="tl" aria-hidden="true" /><i className="br" aria-hidden="true" />
        </figure>
      </div>
      <div className="wrap rk-close">
        <p><T es="Esto es lo que te ofrecemos." en="Here's what we offer." /></p>
        <a className="btn btn-line" href="#nosotros"><T es="Conoce nuestra propuesta" en="See what we offer" /><Arrow /></a>
      </div>
    </section>
  );
}
