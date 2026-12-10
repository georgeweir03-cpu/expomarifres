import { useLayoutEffect, useRef } from 'react';
import { gsap, NO_REDUCE } from '../motion.js';
import { T, useLang } from '../lang.jsx';
import { Words } from '../ui.jsx';

// Certificaciones reales de la empresa. Se muestran tal como fueron proporcionadas,
// sin alterar nombres, logotipos ni elementos oficiales.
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
  const track = useRef();
  const { l } = useLang();
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(r);
    mm.add(NO_REDUCE, () => {
      gsap.from('.cert-chip', { y: 16, opacity: 0, duration: 0.6, stagger: 0.05, ease: 'power3.out', scrollTrigger: { trigger: '.cert-row', start: 'top 88%', once: true } });
      // Cinta horizontal continua (misma técnica que la cinta de mercados): 2 copias, -50% = bucle sin saltos
      const tw = gsap.to(track.current, { xPercent: -50, duration: 34, ease: 'none', repeat: -1 });
      const pause = () => tw.pause();
      const resume = () => tw.play();
      const el = r.current.querySelector('.cert-row');
      el.addEventListener('mouseenter', pause);
      el.addEventListener('mouseleave', resume);
      el.addEventListener('focusin', pause);
      el.addEventListener('focusout', resume);
      return () => {
        tw.kill();
        el.removeEventListener('mouseenter', pause);
        el.removeEventListener('mouseleave', resume);
        el.removeEventListener('focusin', pause);
        el.removeEventListener('focusout', resume);
      };
    });
    return () => mm.revert();
  }, []);
  const i = l === 'en' ? 1 : 0;
  const chip = (c, hide, k) => (
    <div className="cert-chip" key={k} aria-hidden={hide || undefined} tabIndex={hide ? -1 : 0} title={c.note[i]}>
      <img className="cert-logo-mq" src={c.img} alt={hide ? '' : c.name} loading="lazy" decoding="async" />
      <span className="cert-name-mq">{c.name}</span>
      <i className="cert-sep" aria-hidden="true">✦</i>
    </div>
  );
  return (
    <section id="certificaciones" className="sec-sand" ref={r}>
      <div className="wrap">
        <div className="cert-head">
          <p className="eyebrow rv"><T es="Calidad y cumplimiento" en="Quality and compliance" /></p>
          <h2><Words es="Registros y controles sanitarios que respaldan nuestra actividad comercial." en="Health registrations and controls that back our commercial activity." /></h2>
          <p className="intro rv"><T es="La comercialización de productos pesqueros requiere atención a los procesos sanitarios, los controles aplicables y las condiciones de conservación. Estos son los registros y certificaciones asociados a nuestra actividad."
                                   en="Marketing fishery products calls for careful attention to health processes, applicable controls and storage conditions. These are the registrations and certifications associated with our activity." /></p>
        </div>
        <div className="cert-row">
          <div className="cert-track" ref={track}>
            {CERTS.map((c, n) => chip(c, false, 'a' + n))}
            {CERTS.map((c, n) => chip(c, true, 'b' + n))}
          </div>
        </div>
      </div>
    </section>
  );
}
