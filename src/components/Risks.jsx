import { useLayoutEffect, useRef } from 'react';
import { gsap, NO_REDUCE } from '../motion.js';
import { T } from '../lang.jsx';
import { Words, Arrow } from '../ui.jsx';

// Pregunta comercial -> respuesta que conecta con la propuesta de valor -> transición a "Nosotros".
// No es una lista de riesgos/dificultades: es una narrativa comercial continua.
export default function Risks() {
  const r = useRef();
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(r);
    mm.add(NO_REDUCE, () => {
      gsap.fromTo('.rk-rule', { scaleX: 0, transformOrigin: 'left' }, { scaleX: 1, duration: 1.1, ease: 'power3.inOut', scrollTrigger: { trigger: '.rk-ans', start: 'top 85%', once: true } });
      gsap.from('.rk-close > *', { y: 26, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: '.rk-close', start: 'top 88%', once: true } });
    });
    return () => mm.revert();
  }, []);
  return (
    <section id="compradores" className="sec-dark rk" ref={r}>
      <div className="wrap rk-grid">
        <div className="rk-head">
          <h2><Words
            es="Un buen abastecimiento comienza con el proveedor correcto"
            en="Reliable sourcing starts with the right supplier" /></h2>
        </div>
        <div className="rk-ans">
          <i className="rk-rule" aria-hidden="true" />
          <p className="intro rv">
            <T es="Elegir productos del mar para tu negocio requiere calidad, confianza y una propuesta comercial que responda a tus necesidades."
               en="Choosing seafood products for your business requires quality, trust, and a commercial offering that meets your needs." />
          </p>
          <p className="intro rv rk-bridge">
            <T es="En EXPOMARIFRES conectamos tu negocio con camarones congelados y mariscos ecuatorianos."
               en="At EXPOMARIFRES, we connect your business with frozen shrimp and Ecuadorian seafood products." />
          </p>
        </div>
      </div>
      <div className="wrap rk-close">
        <p><T es="Esto es lo que te ofrecemos." en="Here's what we offer." /></p>
        <a className="btn btn-line" href="#nosotros"><T es="Conoce nuestra propuesta" en="See what we offer" /><Arrow /></a>
      </div>
    </section>
  );
}
