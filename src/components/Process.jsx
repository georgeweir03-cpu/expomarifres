import { useLayoutEffect, useRef } from 'react';
import { gsap, NO_REDUCE } from '../motion.js';
import { T } from '../lang.jsx';
import { Words, Arrow } from '../ui.jsx';

// Describe el proceso comercial real: el mismo que ofrece el formulario de contacto. No se inventan pasos.
const STEPS = [
  [['Escríbenos', 'Write to us'], ['Cuéntanos qué producto y qué volumen necesitas, por el formulario o por WhatsApp.', 'Tell us what product and volume you need, through the form or WhatsApp.']],
  [['Revisamos tu consulta', 'We review your inquiry'], ['Confirmamos disponibilidad y condiciones para tu pedido.', 'We confirm availability and terms for your order.']],
  [['Te respondemos con una cotización', 'We reply with a quote'], ['Recibes una respuesta directa de la empresa, sin intermediarios.', 'You get a direct reply from the company, with no intermediaries.']],
];

export default function Process() {
  const r = useRef();
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(r);
    mm.add(NO_REDUCE, () => {
      gsap.from('.hw-step', { y: 24, opacity: 0, duration: 0.85, stagger: 0.14, ease: 'power3.out', scrollTrigger: { trigger: '.hw-list', start: 'top 85%', once: true } });
      gsap.fromTo('.hw-rule', { scaleX: 0, transformOrigin: 'left' }, { scaleX: 1, duration: 1.1, ease: 'power3.inOut', scrollTrigger: { trigger: '.hw-list', start: 'top 85%', once: true } });
    });
    return () => mm.revert();
  }, []);
  return (
    <section id="como-trabajamos" ref={r}>
      <div className="wrap">
        <div className="hw-head">
          <h2><Words es="Cómo trabajamos" en="How we work" /></h2>
          <p className="intro rv"><T es="Tres pasos entre tu primera consulta y tu cotización." en="Three steps between your first inquiry and your quote." /></p>
        </div>
        <i className="hw-rule" aria-hidden="true" />
        <ol className="hw-list">
          {STEPS.map(([h, p], n) => (
            <li className="hw-step" key={h[0]}>
              <span className="hw-n">{String(n + 1).padStart(2, '0')}</span>
              <div><h3><T es={h[0]} en={h[1]} /></h3><p><T es={p[0]} en={p[1]} /></p></div>
            </li>
          ))}
        </ol>
        <a className="btn btn-pri hw-cta" href="#contacto"><T es="Escribir ahora" en="Write to us now" /><Arrow /></a>
      </div>
    </section>
  );
}
