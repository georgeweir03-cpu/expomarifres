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
            es="¿Buscas un proveedor confiable de camarones congelados y productos del mar para tu negocio?"
            en="Looking for a reliable supplier of frozen shrimp and seafood for your business?" /></h2>
        </div>
        <div className="rk-ans">
          <i className="rk-rule" aria-hidden="true" />
          <p className="intro rv">
            <T es="Encontrar un proveedor comercial confiable significa contar con productos que respondan a las necesidades de tu negocio, información clara sobre lo que compras y una relación comercial en la que puedas apoyarte pedido tras pedido."
               en="Finding a reliable commercial supplier means having products that meet your business's needs, clear information about what you buy, and a business relationship you can rely on, order after order." />
          </p>
          <p className="intro rv rk-bridge">
            <T es="En EXPOMARIFRES S.A. trabajamos desde ese punto de partida: comercio mayorista de camarón congelado y productos pesqueros desde Guayaquil, Ecuador, con atención directa y condiciones claras para importadores y distribuidores."
               en="At EXPOMARIFRES S.A. we work from that starting point: wholesale trade of frozen shrimp and fishery products from Guayaquil, Ecuador, with direct service and clear terms for importers and distributors." />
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
