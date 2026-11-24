import { useLayoutEffect, useRef } from 'react';
import { gsap, NO_REDUCE } from '../motion.js';
import { T } from '../lang.jsx';
import { Words } from '../ui.jsx';

// IMPORTANTE: contenido de demostración / provisional. No son clientes reales de EXPOMARIFRES;
// se usan solo como ejemplo visual de la sección mientras no haya reseñas reales que publicar.
const DEMO = [
  { init: 'JM', name: 'Jean-Pierre M.',
    role: ['Importador · África', 'Importer · Africa'],
    quote: ['Contar con relaciones comerciales confiables es fundamental para abastecer nuestro mercado de productos del mar.',
            'Reliable business relationships are essential to supplying our seafood market.'] },
  { init: 'TL', name: 'Thomas Laurent',
    role: ['Distribuidor de productos del mar · Francia', 'Seafood distributor · France'],
    quote: ['Valoramos las relaciones comerciales basadas en la confianza, el compromiso y la cooperación a largo plazo.',
            'We value business relationships built on trust, commitment and long-term cooperation.'] },
  { init: 'AC', name: 'Andrés C.',
    role: ['Comprador comercial · Ecuador', 'Commercial buyer · Ecuador'],
    quote: ['Trabajar con empresas que conocen el sector de productos del mar facilita nuestras operaciones comerciales.',
            'Working with companies that understand the seafood industry makes our commercial operations easier.'] },
];

export default function Testimonials() {
  const r = useRef();
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(r);
    mm.add(NO_REDUCE, () => {
      gsap.from('.ts-card', { y: 22, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: '.ts-grid', start: 'top 85%', once: true } });
    });
    return () => mm.revert();
  }, []);
  return (
    <section id="confianza" ref={r}>
      <div className="wrap">
        <div className="ts-head">
          <h2><Words es="Las relaciones comerciales construyen confianza." en="Building trust beyond borders." /></h2>
          <p className="intro rv"><T es="Cada relación comercial representa una oportunidad para crecer y construir conexiones más allá de las fronteras." en="Every business relationship is an opportunity to grow and build connections across borders." /></p>
        </div>
        <ul className="ts-grid">
          {DEMO.map((d) => (
            <li className="ts-card" key={d.name}>
              <span className="ts-av" aria-hidden="true">{d.init}</span>
              <div className="ts-body">
                <p className="ts-quote">"<T es={d.quote[0]} en={d.quote[1]} />"</p>
                <p className="ts-who"><b>{d.name}</b><span><T es={d.role[0]} en={d.role[1]} /></span></p>
              </div>
            </li>
          ))}
        </ul>
        <p className="ts-note">
          <T es="Ejemplos ilustrativos de relación comercial, con fines de presentación."
             en="Illustrative examples of business relationships, for presentation purposes." />
        </p>
      </div>
    </section>
  );
}
