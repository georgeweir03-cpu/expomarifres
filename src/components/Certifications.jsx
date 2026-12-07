import { useLayoutEffect, useRef } from 'react';
import { gsap, NO_REDUCE } from '../motion.js';
import { T } from '../lang.jsx';
import { Words } from '../ui.jsx';

// Certificaciones reales de la empresa. Se muestran tal como fueron proporcionadas,
// sin alterar nombres, logotipos ni elementos oficiales.
const CERTS = [
  { img: '/img/certs/fda.webp', name: 'FDA', note: ['Registro sanitario, EE. UU.', 'Food facility registration, U.S.'] },
  { img: '/img/certs/haccp.webp', name: 'HACCP', note: ['Análisis de peligros y puntos críticos de control', 'Hazard analysis and critical control points'] },
  { img: '/img/certs/gmp.webp', name: 'GMP', note: ['Buenas prácticas de manufactura', 'Good manufacturing practices'] },
  { img: '/img/certs/ce.webp', name: 'CE', note: ['Conformidad, Unión Europea', 'Conformity, European Union'] },
  { img: '/img/certs/dipoa.webp', name: 'DIPOA', note: ['Registro sanitario, Brasil', 'Health registration, Brazil'] },
  { img: '/img/certs/inp-ecuador.webp', name: 'Instituto Nacional de Pesca', note: ['Ecuador', 'Ecuador'] },
  { img: '/img/certs/magap.webp', name: 'MAGAP', note: ['Ministerio de Agricultura, Ganadería, Acuacultura y Pesca', 'Ministry of Agriculture, Livestock, Aquaculture and Fisheries'] },
];

export default function Certifications() {
  const r = useRef();
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(r);
    mm.add(NO_REDUCE, () => {
      gsap.from('.cert-card', { y: 22, opacity: 0, scale: 0.96, duration: 0.75, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: '.cert-grid', start: 'top 85%', once: true } });
    });
    return () => mm.revert();
  }, []);
  return (
    <section id="certificaciones" className="sec-sand" ref={r}>
      <div className="wrap">
        <div className="cert-head">
          <p className="eyebrow rv"><T es="Calidad y cumplimiento" en="Quality and compliance" /></p>
          <h2><Words es="Un proceso respaldado por registros y controles sanitarios." en="A process backed by health registrations and controls." /></h2>
          <p className="intro rv"><T es="La calidad del camarón depende de un proceso cuidado en cada etapa, desde la recepción hasta el empaque. Estas son algunas de las certificaciones y registros sanitarios asociados a nuestra actividad."
                                   en="Shrimp quality depends on a carefully controlled process at every stage, from intake to packing. These are some of the certifications and health registrations associated with our activity." /></p>
        </div>
        <ul className="cert-grid">
          {CERTS.map((c) => (
            <li className="cert-card" key={c.name}>
              <div className="cert-logo"><img src={c.img} alt={c.name} loading="lazy" decoding="async" /></div>
              <p className="cert-name">{c.name}</p>
              <p className="cert-note"><T es={c.note[0]} en={c.note[1]} /></p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
