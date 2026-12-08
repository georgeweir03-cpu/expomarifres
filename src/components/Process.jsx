import { useLayoutEffect, useRef } from 'react';
import { gsap, NO_REDUCE } from '../motion.js';
import { T } from '../lang.jsx';
import { Words, Arrow } from '../ui.jsx';

// Describe el proceso comercial real: el mismo que ofrece el formulario de contacto. No se inventan pasos.
const STEPS = [
  [['Envíe su solicitud', 'Send your request'], ['Indique el producto de su interés, el volumen requerido y el mercado de destino, por formulario o WhatsApp.', 'Tell us the product you are interested in, the volume required and the destination market, through the form or WhatsApp.']],
  [['Evaluamos sus requerimientos', 'We review your requirements'], ['El equipo comercial revisa su solicitud y verifica la disponibilidad y las condiciones correspondientes.', 'Our commercial team reviews your request and checks availability and the applicable terms.']],
  [['Reciba su cotización', 'Receive your quote'], ['Preparamos una respuesta comercial de acuerdo con los detalles de su solicitud.', 'We prepare a commercial reply based on the details of your request.']],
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
          <h2><Words es="Un proceso comercial claro y directo." en="A clear, direct commercial process." /></h2>
          <p className="intro rv"><T es="Facilitamos el contacto con compradores mediante un proceso de atención organizado en tres etapas." en="We make it easy for buyers to reach us, with a service process organized in three stages." /></p>
        </div>
        <i className="hw-rule" aria-hidden="true" />
        <ol className="hw-list">
          {STEPS.map(([h, p], n) => (
            <li className="hw-step" key={h[0]}>
              <span className="hw-n">{n + 1}</span>
              <h3><T es={h[0]} en={h[1]} /></h3>
              <p><T es={p[0]} en={p[1]} /></p>
            </li>
          ))}
        </ol>
        <a className="btn btn-pri hw-cta" href="#contacto"><T es="Contactar con el equipo comercial" en="Contact our commercial team" /><Arrow /></a>
      </div>
    </section>
  );
}
