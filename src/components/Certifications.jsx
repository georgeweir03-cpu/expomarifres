import { useLayoutEffect, useRef } from 'react';
import { gsap, NO_REDUCE } from '../motion.js';
import { T, useLang } from '../lang.jsx';
import { Words } from '../ui.jsx';

// Certificaciones reales de la empresa. Se muestran tal como fueron proporcionadas,
// sin alterar nombres, logotipos ni elementos oficiales. Presentación estática:
// 4 arriba y 3 centradas abajo, cada logo completo y bien visible (sin recorte).
const CERTS = [
  { img: '/img/certs/fda.webp', name: 'FDA', note: ['Registro sanitario, Estados Unidos', 'Food facility registration, United States'] },
  { img: '/img/certs/haccp.webp', name: 'HACCP', note: ['Análisis de peligros y puntos críticos de control', 'Hazard analysis and critical control points'] },
  { img: '/img/certs/gmp.webp', name: 'GMP', note: ['Buenas prácticas de manufactura', 'Good manufacturing practices'] },
  { img: '/img/certs/ce.webp', name: 'CE', note: ['Referencia de conformidad, Unión Europea', 'Conformity reference, European Union'] },
  { img: '/img/certs/dipoa.webp', name: 'DIPOA', note: ['Registro sanitario, Brasil', 'Health registration, Brazil'] },
  { img: '/img/certs/inp-ecuador.webp', name: 'Instituto Nacional de Pesca', note: ['Entidad de referencia del sector pesquero ecuatoriano', 'Reference body for the Ecuadorian fishing sector'] },
  { img: '/img/certs/magap.webp', name: 'MAGAP', note: ['Ministerio de Agricultura, Ganadería, Acuacultura y Pesca', 'Ministry of Agriculture, Livestock, Aquaculture and Fisheries'] },
];

export default function Certifications() {
  const r = useRef();
  const { l } = useLang();
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(r);
    mm.add(NO_REDUCE, () => {
      gsap.from('.cert-cell', { y: 20, opacity: 0, duration: 0.7, stagger: 0.07, ease: 'power3.out', scrollTrigger: { trigger: '.cert-grid', start: 'top 88%', once: true } });
    });
    return () => mm.revert();
  }, []);
  const i = l === 'en' ? 1 : 0;
  return (
    <section id="certificaciones" className="sec-sand" ref={r}>
      <div className="wrap">
        <div className="cert-head">
          <p className="eyebrow rv"><T es="Calidad y cumplimiento" en="Quality and compliance" /></p>
          <h2><Words es="Registros y controles sanitarios que respaldan nuestra actividad comercial." en="Health registrations and controls that back our commercial activity." /></h2>
          <p className="intro rv"><T es="La comercialización de productos pesqueros requiere atención a los procesos sanitarios, los controles aplicables y las condiciones de conservación. Estos son los registros y certificaciones asociados a nuestra actividad."
                                   en="Marketing fishery products calls for careful attention to health processes, applicable controls and storage conditions. These are the registrations and certifications associated with our activity." /></p>
        </div>
        <div className="cert-grid">
          {CERTS.map((c) => (
            <div className="cert-cell" key={c.name}>
              <div className="cert-box"><img src={c.img} alt={c.name} loading="lazy" decoding="async" /></div>
              <h3 className="cert-name">{c.name}</h3>
              <p className="cert-note">{c.note[i]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
