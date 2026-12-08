import { useLayoutEffect, useRef } from 'react';
import { gsap, NO_REDUCE } from '../motion.js';
import { T } from '../lang.jsx';
import { Words } from '../ui.jsx';

// Propuesta de valor: de Ecuador a mercados internacionales, en tres elementos.
const VALUE = [
  [['Origen ecuatoriano', 'Ecuadorian origin'], ['Productos pesqueros provenientes de Ecuador, país reconocido por su actividad acuícola y pesquera.', 'Fishery products from Ecuador, a country recognized for its aquaculture and fishing industry.']],
  [['Volúmenes comerciales', 'Commercial volumes'], ['Oferta de camarón congelado orientada a importadores, distribuidores y compradores mayoristas.', 'Frozen shrimp supply geared to importers, distributors and wholesale buyers.']],
  [['Proyección internacional', 'International reach'], ['Desde Guayaquil, conectamos productos ecuatorianos con oportunidades en distintos mercados.', 'From Guayaquil, we connect Ecuadorian products with opportunities in different markets.']],
];

export default function Value() {
  const r = useRef();
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(r);
    mm.add(NO_REDUCE, () => {
      // Foto: se descubre de derecha a izquierda (lo contrario de "Empresa", para variar la composición)
      gsap.fromTo('.vp-photo', { clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0%)', duration: 1.3, ease: 'power3.inOut', scrollTrigger: { trigger: '.vp-photo', start: 'top 82%', once: true } });
      gsap.fromTo('.vp-photo img', { scale: 1.26 }, { scale: 1.06, duration: 1.8, ease: 'power2.out', scrollTrigger: { trigger: '.vp-photo', start: 'top 82%', once: true } });
      gsap.to('.vp-photo img', { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.vp-photo', start: 'top bottom', end: 'bottom top', scrub: true } });
      // Lista de diferenciadores: cada número y fila entran en cascada
      gsap.from('.vp-item', { x: -18, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '.vp-list', start: 'top 82%', once: true } });
    });
    return () => mm.revert();
  }, []);
  return (
    <section id="nosotros" ref={r}>
      <div className="wrap vp-grid">
        <div className="vp-text">
          <p className="eyebrow rv"><T es="Propuesta comercial" en="Our offer" /></p>
          <h2><Words es="Productos pesqueros ecuatorianos para el comercio internacional." en="Ecuadorian fishery products for international trade." /></h2>
          <p className="intro rv"><T es="Conectamos a importadores y distribuidores con camarón congelado y otros productos pesqueros de origen ecuatoriano, mediante operaciones de comercio mayorista con orientación internacional." en="We connect importers and distributors with frozen shrimp and other fishery products of Ecuadorian origin, through wholesale trade operations with an international focus." /></p>
          <ul className="vp-list">
            {VALUE.map(([h, p], n) => (
              <li className="vp-item" key={h[0]}>
                <i className="vp-n" aria-hidden="true">{String(n + 1).padStart(2, '0')}</i>
                <div><h3><T es={h[0]} en={h[1]} /></h3><p><T es={p[0]} en={p[1]} /></p></div>
              </li>
            ))}
          </ul>
          <p className="vp-note rv">
            <b><T es="Más de 18 años de trayectoria empresarial." en="Over 18 years in business." /></b>
            {' '}<span>Guayaquil, Ecuador · <T es="Desde 2008" en="Since 2008" /></span>
          </p>
        </div>
        <figure className="vp-fig">
          <div className="vp-photo frm">
            <img src="/img/frozen-export.webp" alt="Camarón congelado ecuatoriano preparado para su comercialización internacional" width="900" height="1125" loading="lazy" decoding="async" />
            <i className="tl" aria-hidden="true" /><i className="br" aria-hidden="true" />
          </div>
          <figcaption><T es="Camarón congelado ecuatoriano, listo para su comercialización internacional." en="Ecuadorian frozen shrimp, ready for international trade." /></figcaption>
        </figure>
      </div>
    </section>
  );
}
